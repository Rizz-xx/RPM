import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'admin',
    description: 'Username yang digunakan untuk login',
  })
  @IsString()
  @MinLength(3)
  username!: string;

  @ApiProperty({
    example: 'admin123',
    description: 'Password akun',
  })
  @IsString()
  @MinLength(6)
  password!: string;
}