import { IsNumber, IsString, MinLength } from "class-validator";

export class AddProductDto {
  @IsString()
  @MinLength(3)
  Title!: string;
  @IsNumber()
  Price!: number;
  @IsString()
  Description!: string;
}

