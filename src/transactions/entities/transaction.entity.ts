import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Product } from '../../products/entities/product.entity';

export enum TransactionType {
    ADJUSTMENT = 'adjustment',
    CREATION = 'creation',
}

@Entity('transactions')
export class Transaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'enum',
        enum: TransactionType,
    })
    type: TransactionType;

    @Column('int')
    quantityChange: number;

    @Column('int')
    previousStock: number;

    @Column('int')
    newStock: number;

    @Column('uuid')
    productId: string;

    @Column({ type: 'uuid', nullable: true })
    userId: string;

    @ManyToOne(() => Product)
    @JoinColumn({ name: 'productId' })
    product: Product;

    @CreateDateColumn()
    createdAt: Date;
}
