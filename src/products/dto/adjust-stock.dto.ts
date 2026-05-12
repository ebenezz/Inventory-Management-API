import { IsInt, IsNotEmpty, IsString, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AdjustStockDto {
    @ApiProperty({ example: 'LAP-001', description: 'The ID or SKU of the product to adjust' })
    @IsString() // Changed from IsUUID to IsString
    @IsNotEmpty()
    identifier: string; // Renamed from productId

    @ApiProperty({ example: 10, description: 'Quantity to add (positive) or remove (negative)' })
    @IsInt()
    @IsNotEmpty()
    amount: number;

    @ApiProperty({ example: 'uuid-of-user', description: 'The ID of the user making the change', required: false })
    @IsUUID()
    @IsOptional()
    userId?: string;
}
