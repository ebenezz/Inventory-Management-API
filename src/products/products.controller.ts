import { Controller, Post, Put, Body, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Post()
    create(@Body() createProductDto: CreateProductDto) {
        return this.productsService.create(createProductDto);
    }

    @Get('status/:productId')
    getStatus(@Param('productId') productId: string) {
        return this.productsService.getStatus(productId);
    }

    @Put('adjust')
    adjust(@Body() adjustStockDto: AdjustStockDto) {
        return this.productsService.adjust(adjustStockDto);
    }

}
