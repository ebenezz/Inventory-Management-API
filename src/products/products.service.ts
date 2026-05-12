import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Transaction, TransactionType } from '../transactions/entities/transaction.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productsRepository: Repository<Product>,
        private dataSource: DataSource,
    ) { }

    async create(createProductDto: CreateProductDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {

            const user = await queryRunner.manager.findOne(User, {
                where: { id: createProductDto.createdByUserId },
            });
            if (!user) {
                throw new NotFoundException(`Creator User with ID ${createProductDto.createdByUserId} not found`);
            }
            // 1. Create the product
            const product = this.productsRepository.create({
                sku: createProductDto.sku,
                name: createProductDto.name,
                price: createProductDto.price,
                stock: createProductDto.initialStock,
                createdByUserId: createProductDto.createdByUserId,
            });
            const savedProduct = await queryRunner.manager.save(product);

            // 2. Record the initial transaction
            const transaction = queryRunner.manager.create(Transaction, {
                type: TransactionType.CREATION,
                quantityChange: createProductDto.initialStock,
                previousStock: 0, // It's new, so previous was 0
                newStock: createProductDto.initialStock,
                productId: savedProduct.id,
            });
            await queryRunner.manager.save(transaction);

            await queryRunner.commitTransaction();
            return savedProduct;
        } catch (err) {
            await queryRunner.rollbackTransaction();

            if (err.code === '23505') {
                throw new ConflictException(`Product with SKU "${createProductDto.sku}" already exists`);
            }
            throw err;
        } finally {
            await queryRunner.release();
        }
    }

    async getStatus(identifier: string) {
        // Check if the identifier is a valid UUID
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(identifier);

        const product = await this.productsRepository.findOne({
            where: isUuid ? { id: identifier } : { sku: identifier },
        });

        if (!product) {
            throw new NotFoundException(
                `Product with ${isUuid ? 'ID' : 'SKU'} "${identifier}" not found`,
            );
        }

        return product;
    }


    async adjust(adjustStockDto: AdjustStockDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // 1. Detect if identifier is UUID or SKU
            const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(adjustStockDto.identifier);

            // 2. Find the product
            const product = await queryRunner.manager.findOne(Product, {
                where: isUuid ? { id: adjustStockDto.identifier } : { sku: adjustStockDto.identifier },
                lock: { mode: 'pessimistic_write' },
            });

            if (!product) {
                throw new NotFoundException(
                    `Product with ${isUuid ? 'ID' : 'SKU'} "${adjustStockDto.identifier}" not found`,
                );
            }

            // After finding the product and verifying the User exists:
            if (product.createdByUserId !== adjustStockDto.userId) {
                throw new ForbiddenException(
                    'Unauthorized: Only the person who created this product can adjust its stock',
                );
            }

            if (adjustStockDto.userId) {
                const user = await queryRunner.manager.findOne(User, {
                    where: { id: adjustStockDto.userId },
                });
                if (!user) {
                    throw new NotFoundException(`User with ID ${adjustStockDto.userId} not found`);
                }
            }

            // 4. Capture Previous Stock and Update
            const previousStock = Number(product.stock);
            product.stock = previousStock + adjustStockDto.amount;

            if (product.stock < 0) {
                throw new BadRequestException('Insufficient stock levels for this adjustment');
            }

            await queryRunner.manager.save(product);

            // 5. Record Transaction
            const transaction = queryRunner.manager.create(Transaction, {
                type: TransactionType.ADJUSTMENT,
                quantityChange: adjustStockDto.amount,
                previousStock: previousStock,
                newStock: product.stock,
                productId: product.id,
                userId: adjustStockDto.userId,
            });
            await queryRunner.manager.save(transaction);

            await queryRunner.commitTransaction();
            return product;
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        } finally {
            await queryRunner.release();
        }
    }

}