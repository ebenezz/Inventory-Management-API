import { IsNotEmpty, IsNumber, IsString, IsUUID, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
    @ApiProperty({ example: 'LAP-001', description: 'Unique Stock Keeping Unit' })
    @IsString()
    @IsNotEmpty()
    sku: string;

    @ApiProperty({ example: 'MacBook Pro', description: 'Name of the product' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 1200.50, description: 'Price per unit' })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({ example: 50, description: 'Initial stock level' })
    @IsNumber()
    @Min(0)
    initialStock: number;

    @ApiProperty({ example: 'uuid-of-creator' })
    @IsUUID()
    @IsNotEmpty()
    createdByUserId: string;

}
