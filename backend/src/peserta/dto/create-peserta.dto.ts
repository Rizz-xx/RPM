import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePesertaDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsInt()
  program_id?: number;
}