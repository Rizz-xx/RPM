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
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';

@ApiTags('Programs')
@Controller('programs')
export class ProgramsController {
  constructor(
    private readonly programsService: ProgramsService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Daftar Program',
    description:
      'Mengambil daftar program dengan pagination, pencarian, dan sorting.',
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
    example: 'Pelatihan',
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
    description: 'Data program berhasil diambil.',
  })
  @ResponseMessage('Data program berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.programsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Detail Program',
    description:
      'Mengambil detail program berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Detail program berhasil diambil.',
  })
  @ApiResponse({
    status: 404,
    description: 'Program tidak ditemukan.',
  })
  @ResponseMessage('Detail program berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.programsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Tambah Program',
    description: 'Menambahkan program baru.',
  })
  @ApiResponse({
    status: 201,
    description: 'Program berhasil dibuat.',
  })
  @ResponseMessage('Program berhasil dibuat')
  create(
    @Body() createProgramDto: CreateProgramDto,
  ) {
    return this.programsService.create(createProgramDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Update Program',
    description:
      'Memperbarui data program berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Program berhasil diperbarui.',
  })
  @ApiResponse({
    status: 404,
    description: 'Program tidak ditemukan.',
  })
  @ResponseMessage('Program berhasil diperbarui')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProgramDto: UpdateProgramDto,
  ) {
    return this.programsService.update(
      id,
      updateProgramDto,
    );
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Hapus Program',
    description:
      'Menghapus program berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Program berhasil dihapus.',
  })
  @ApiResponse({
    status: 404,
    description: 'Program tidak ditemukan.',
  })
  @ResponseMessage('Program berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.programsService.remove(id);
  }
}