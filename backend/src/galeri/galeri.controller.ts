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

import { GaleriService } from './galeri.service';
import { CreateGaleriDto } from './dto/create-galeri.dto';
import { UpdateGaleriDto } from './dto/update-galeri.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('galeri')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class GaleriController {
  constructor(
    private readonly galeriService: GaleriService,
  ) {}

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/galeri',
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
          !file.originalname.match(
            /\.(jpg|jpeg|png|webp)$/i,
          )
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
  @ResponseMessage('Foto galeri berhasil diunggah')
  uploadFile(
    @UploadedFile()
    file: Express.Multer.File,
  ) {
    return {
      filename: file.filename,
      url: `/uploads/galeri/${file.filename}`,
    };
  }

  @Post()
  @ResponseMessage('Data galeri berhasil ditambahkan')
  create(
    @Body() createGaleriDto: CreateGaleriDto,
  ) {
    return this.galeriService.create(
      createGaleriDto,
    );
  }

  @Get()
  @ResponseMessage('Data galeri berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.galeriService.findAll(query);
  }

  @Get(':id')
  @ResponseMessage('Detail galeri berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.galeriService.findOne(id);
  }

  @Patch(':id')
  @ResponseMessage('Data galeri berhasil diperbarui')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGaleriDto: UpdateGaleriDto,
  ) {
    return this.galeriService.update(
      id,
      updateGaleriDto,
    );
  }

  @Delete(':id')
  @ResponseMessage('Data galeri berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.galeriService.remove(id);
  }
}