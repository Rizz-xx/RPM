import {
  IsOptional,
  IsString,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateGaleriDto {
  @ApiPropertyOptional({
    example: 'Kegiatan Pelatihan Batch 1',
    description: 'Judul foto galeri',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({
    example: '1753681262905-123456789.jpg',
    description: 'Nama file hasil upload',
  })
  @IsString()
  filename!: string;

  @ApiPropertyOptional({
    example: 'Peserta sedang mengikuti sesi praktik.',
    description: 'Keterangan foto',
  })
  @IsOptional()
  @IsString()
  caption?: string;
}