import {
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateGaleriDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsString()
  filename!: string;

  @IsOptional()
  @IsString()
  caption?: string;
}