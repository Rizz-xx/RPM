import { Body, Controller, Delete, Get, Param, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ProdukService } from './produk.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('produk')
export class ProdukController {
  constructor(private readonly produkService: ProdukService) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',

        filename: (req, file, callback) => {
          const uniqueName =
            Date.now() +
            '-' +
            Math.round(Math.random() * 1e9) +
            extname(file.originalname);

          callback(null, uniqueName);
        },
      }),
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    return {
      filename: file.filename,
      url: `/uploads/${file.filename}`,
    };
  }

  @Post()
  async create(@Body() data: CreateProdukDto) {
    return this.produkService.create(data);
  }

  @Get()
  async findAll() {
    return this.produkService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
  return this.produkService.findOne(Number(id));
  }

  @Patch(':id')
  async update(@Param('id') id: string,@Body() data: UpdateProdukDto,) {
  return this.produkService.update(Number(id), data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
  return this.produkService.remove(Number(id));
  }
}