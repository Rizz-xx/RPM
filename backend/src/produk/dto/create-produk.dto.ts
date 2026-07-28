import {
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateProdukDto {
  @ApiProperty({
    example: 'Modul Belajar NestJS',
    description: 'Nama produk',
  })
  @IsString()
  name!: string;

  @ApiPropertyOptional({
    example: 'Modul pembelajaran backend menggunakan NestJS.',
    description: 'Deskripsi produk',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: 150000,
    description: 'Harga produk',
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiPropertyOptional({
    example: '1753681262905-123456789.png',
    description: 'Nama file gambar hasil upload',
  })
  @IsOptional()
  @IsString()
  image?: string;
}