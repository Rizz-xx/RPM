import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateProgramDto {
  @ApiProperty({
    example: 'Pelatihan Web Development',
    description: 'Nama program pelatihan',
  })
  @IsString()
  title!: string;

  @ApiPropertyOptional({
    example: 'Belajar membuat website menggunakan Next.js dan NestJS',
    description: 'Deskripsi program',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example: '2026-08-01',
    description: 'Tanggal mulai program',
  })
  @IsOptional()
  @IsDateString()
  start_date?: string;

  @ApiPropertyOptional({
    example: '2026-08-15',
    description: 'Tanggal selesai program',
  })
  @IsOptional()
  @IsDateString()
  end_date?: string;

  @ApiPropertyOptional({
    example: 500000,
    description: 'Biaya program',
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;
}