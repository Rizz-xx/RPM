import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { ProdukService } from './produk.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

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

      limits: {
        fileSize: 5 * 1024 * 1024,
      },

      fileFilter: (req, file, callback) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)) {
          return callback(
            new Error('Hanya file JPG, JPEG, PNG, dan WEBP yang diperbolehkan'),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  @ResponseMessage('Gambar produk berhasil diunggah')
  uploadFile(
    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return {
      filename: file.filename,
      url: `/uploads/${file.filename}`,
    };
  }

  @Post()
  @ResponseMessage('Produk berhasil dibuat')
  async create(@Body() data: CreateProdukDto) {
    return this.produkService.create(data);
  }

  @Get()
  @ResponseMessage('Data produk berhasil diambil')
  async findAll() {
    return this.produkService.findAll();
  }

  @Get(':id')
  @ResponseMessage('Detail produk berhasil diambil')
  async findOne(@Param('id') id: string) {
    return this.produkService.findOne(Number(id));
  }

  @Patch(':id')
  @ResponseMessage('Produk berhasil diperbarui')
  async update(
    @Param('id') id: string,
    @Body() data: UpdateProdukDto,
  ) {
    return this.produkService.update(Number(id), data);
  }

  @Delete(':id')
  @ResponseMessage('Produk berhasil dihapus')
  async remove(@Param('id') id: string) {
    return this.produkService.remove(Number(id));
  }
}