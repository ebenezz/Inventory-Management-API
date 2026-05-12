import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';

@Injectable()
export class TransactionsService {
    constructor(
        @InjectRepository(Transaction)
        private transactionsRepository: Repository<Transaction>,
    ) { }

    findAll() {
        return this.transactionsRepository.find({
            order: { createdAt: 'DESC' },
            relations: ['product'], // Optional: shows product details in the log
        });
    }
}
