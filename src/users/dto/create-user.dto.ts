import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
    @ApiProperty({ example: 'abenezer@gmail.com', description: 'The email of the user' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'Abenezer Tewodros', description: 'The full name of the user' })
    @IsString()
    @IsNotEmpty()
    name: string;
}
