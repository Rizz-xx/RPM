import {
  ApiPropertyOptional,
} from '@nestjs/swagger';

import {
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { Transform } from 'class-transformer';

export class PaginationQueryDto {

  @ApiPropertyOptional({
    example: 1,
    description: 'Nomor halaman',
  })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  page = 1;

  @ApiPropertyOptional({
    example: 10,
    description: 'Jumlah data per halaman',
  })
  @IsOptional()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  limit = 10;

  @ApiPropertyOptional({
    example: 'pelatihan',
    description: 'Kata kunci pencarian',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    example: 'created_at',
    description: 'Field untuk sorting',
  })
  @IsOptional()
  @IsString()
  sortBy?: string;

  @ApiPropertyOptional({
    example: 'desc',
    enum: ['asc', 'desc'],
    description: 'Urutan sorting',
  })
  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc';
}