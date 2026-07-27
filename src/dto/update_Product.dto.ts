import { IsNumber, IsOptional, IsString, MinLength } from 'class-validator';
export class UpdateProductDto {
  @IsString()
  @MinLength(3)
  @IsOptional()
  Title!: string;
  @IsNumber()
  @IsOptional()
  Price!: number;
  @IsString()
  @IsOptional()
  Description!: string;
}
