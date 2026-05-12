import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Product } from './products/entities/product.entity';
import { User } from './users/entities/user.entity';
import { Transaction } from './transactions/entities/transaction.entity';

config(); // Load .env file

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [Product, User, Transaction],
    migrations: [__dirname + '/migrations/*{.ts,.js}'],
    synchronize: false,
});
