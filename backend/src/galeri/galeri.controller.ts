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
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { GaleriService } from './galeri.service';
import { CreateGaleriDto } from './dto/create-galeri.dto';
import { UpdateGaleriDto } from './dto/update-galeri.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Galeri')
@Controller('galeri')
export class GaleriController {
  constructor(
    private readonly galeriService: GaleriService,
  ) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Upload Foto Galeri',
    description: 'Mengunggah foto galeri ke server.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Foto galeri berhasil diunggah.',
  })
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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Tambah Galeri',
    description: 'Menambahkan data galeri baru.',
  })
  @ApiResponse({
    status: 201,
    description: 'Data galeri berhasil ditambahkan.',
  })
  @ResponseMessage('Data galeri berhasil ditambahkan')
  create(
    @Body() createGaleriDto: CreateGaleriDto,
  ) {
    return this.galeriService.create(
      createGaleriDto,
    );
  }

  @Get()
  @ApiOperation({
    summary: 'Daftar Galeri',
    description:
      'Mengambil daftar galeri dengan pagination, pencarian, dan sorting.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
  })
  @ApiQuery({
    name: 'search',
    required: false,
    example: 'Workshop',
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    example: 'created_at',
  })
  @ApiQuery({
    name: 'sortOrder',
    required: false,
    enum: ['asc', 'desc'],
  })
  @ApiResponse({
    status: 200,
    description: 'Data galeri berhasil diambil.',
  })
  @ResponseMessage('Data galeri berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.galeriService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Detail Galeri',
    description:
      'Mengambil detail galeri berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Detail galeri berhasil diambil.',
  })
  @ApiResponse({
    status: 404,
    description: 'Galeri tidak ditemukan.',
  })
  @ResponseMessage('Detail galeri berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.galeriService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update Galeri',
    description:
      'Memperbarui data galeri berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Data galeri berhasil diperbarui.',
  })
  @ApiResponse({
    status: 404,
    description: 'Galeri tidak ditemukan.',
  })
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
  @ApiOperation({
    summary: 'Hapus Galeri',
    description:
      'Menghapus data galeri berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Data galeri berhasil dihapus.',
  })
  @ApiResponse({
    status: 404,
    description: 'Galeri tidak ditemukan.',
  })
  @ResponseMessage('Data galeri berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.galeriService.remove(id);
  }
}