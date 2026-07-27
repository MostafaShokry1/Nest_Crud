import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';
import { Product } from '../schemas/product.schema';
import { Model } from 'mongoose';
import { AddProductDto } from '../dto/add_Product.dto';
import { UpdateProductDto } from '../dto/update_Product.dto';

@Injectable()
export class ProductService {
   constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}
  
  getProduct(): Promise<Product[]> {
    return this.productModel.find().exec();
  }
  addProduct(product: AddProductDto): Promise<Product> {
    return this.productModel.create(product);
  }
  updateProducts(id: string, product: UpdateProductDto): Promise<Product | null> {
    return this.productModel.findByIdAndUpdate(id, product);
  }
  deleteProducts(id: string): Promise<Product | null> {
    return this.productModel.findByIdAndDelete(id);
  }
}
 