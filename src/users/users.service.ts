import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }
    async create(createUserDto: CreateUserDto) {
        try {
            const user = this.usersRepository.create(createUserDto);
            return await this.usersRepository.save(user);
        } catch (error) {
            // Check for PostgreSQL unique constraint violation error code
            if (error.code === '23505') {
                throw new ConflictException('User with this email already exists');
            }
            throw error;
        }
    }
}