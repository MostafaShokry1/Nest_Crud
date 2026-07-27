
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Product {
  @Prop({required: true})
  Title!: string;

  @Prop({required: true})
  Price!: number;

  @Prop({required: true})
  Description!: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
