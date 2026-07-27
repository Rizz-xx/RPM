import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

import { ProdukService } from './produk.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('produk')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class ProdukController {
  constructor(
    private readonly produkService: ProdukService,
  ) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/produk',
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
        if (
          !file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)
        ) {
          return callback(
            new Error(
              'Hanya file JPG, JPEG, PNG, dan WEBP yang diperbolehkan',
            ),
            false,
          );
        }

        callback(null, true);
      },
    }),
  )
  @ResponseMessage('Gambar produk berhasil diunggah')
  uploadFile(
    @UploadedFile() file: Express.Multer.File,
  ) {
    return {
      filename: file.filename,
      url: `/uploads/produk/${file.filename}`,
    };
  }

  @Get()
  @ResponseMessage('Data produk berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.produkService.findAll(query);
  }

  @Get(':id')
  @ResponseMessage('Detail produk berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.produkService.findOne(id);
  }

  @Post()
  @ResponseMessage('Produk berhasil dibuat')
  create(
    @Body() createProdukDto: CreateProdukDto,
  ) {
    return this.produkService.create(createProdukDto);
  }

  @Patch(':id')
  @ResponseMessage('Produk berhasil diperbarui')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProdukDto: UpdateProdukDto,
  ) {
    return this.produkService.update(
      id,
      updateProdukDto,
    );
  }

  @Delete(':id')
  @ResponseMessage('Produk berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.produkService.remove(id);
  }
}