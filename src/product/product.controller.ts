import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductService } from './product.service';
import { AddProductDto } from '../dto/add_Product.dto';
import { UpdateProductDto } from '../dto/update_Product.dto';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @Get()
  getproducts(): any {
    return this.productService.getProduct();
  }
  @Post()
  addproducts(@Body() product: AddProductDto) {
    return this.productService.addProduct(product);
  }
  @Put(':id')
  updateproducts(@Body() product: UpdateProductDto,@Param() params: { id: string }) {
    return this.productService.updateProducts(params.id, product);
  }
  @Delete(':id')
  deleteproducts(@Param() params: { id: string }) {
    return this.productService.deleteProducts(params.id);
  }
}
