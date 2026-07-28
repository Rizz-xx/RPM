import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'admin',
    description: 'Username untuk login',
  })
  @IsString()
  username!: string;

  @ApiProperty({
    example: 'admin123',
    description: 'Password minimal 6 karakter',
  })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiPropertyOptional({
    example: 'Administrator',
    description: 'Nama lengkap user',
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: 'admin',
    description: 'Role user',
    default: 'admin',
  })
  @IsOptional()
  @IsString()
  role?: string;
}