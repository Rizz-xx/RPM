import {
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateProdukDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsString()
  image?: string;
}