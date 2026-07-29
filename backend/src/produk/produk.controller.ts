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

import { ProdukService } from './produk.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Produk')
@Controller('produk')
export class ProdukController {
  constructor(
    private readonly produkService: ProdukService,
  ) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Upload Gambar Produk',
    description:
      'Mengunggah gambar produk ke server.',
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
    description: 'Gambar produk berhasil diunggah.',
  })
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
  @ApiOperation({
    summary: 'Daftar Produk',
    description:
      'Mengambil daftar produk dengan pagination, pencarian, dan sorting.',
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
    example: 'Kopi',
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
    description: 'Data produk berhasil diambil.',
  })
  @ResponseMessage('Data produk berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.produkService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Detail Produk',
    description:
      'Mengambil detail produk berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Detail produk berhasil diambil.',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan.',
  })
  @ResponseMessage('Detail produk berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.produkService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Tambah Produk',
    description: 'Menambahkan produk baru.',
  })
  @ApiResponse({
    status: 201,
    description: 'Produk berhasil dibuat.',
  })
  @ResponseMessage('Produk berhasil dibuat')
  create(
    @Body() createProdukDto: CreateProdukDto,
  ) {
    return this.produkService.create(createProdukDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update Produk',
    description:
      'Memperbarui data produk berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Produk berhasil diperbarui.',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan.',
  })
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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Hapus Produk',
    description:
      'Menghapus produk berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Produk berhasil dihapus.',
  })
  @ApiResponse({
    status: 404,
    description: 'Produk tidak ditemukan.',
  })
  @ResponseMessage('Produk berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.produkService.remove(id);
  }
}