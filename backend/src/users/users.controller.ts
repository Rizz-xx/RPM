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

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guards';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'Daftar User',
    description:
      'Mengambil daftar user dengan fitur pagination, pencarian, dan sorting.',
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
    example: 'admin',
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
    description: 'Data user berhasil diambil.',
  })
  @ResponseMessage('Data user berhasil diambil')
  findAll(
    @Query() paginationQuery: PaginationQueryDto,
  ) {
    return this.usersService.findAll(
      paginationQuery,
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Detail User',
    description:
      'Mengambil detail user berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Detail user berhasil diambil.',
  })
  @ApiResponse({
    status: 404,
    description: 'User tidak ditemukan.',
  })
  @ResponseMessage('Detail user berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.usersService.findOne(id);
  }

  @Post()
  @ApiOperation({
    summary: 'Tambah User',
    description: 'Menambahkan user baru.',
  })
  @ApiResponse({
    status: 201,
    description: 'User berhasil dibuat.',
  })
  @ApiResponse({
    status: 409,
    description: 'Username sudah digunakan.',
  })
  @ResponseMessage('User berhasil dibuat')
  create(
    @Body() createUserDto: CreateUserDto,
  ) {
    return this.usersService.create(
      createUserDto,
    );
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update User',
    description:
      'Memperbarui data user berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'User berhasil diperbarui.',
  })
  @ApiResponse({
    status: 404,
    description: 'User tidak ditemukan.',
  })
  @ResponseMessage('User berhasil diperbarui')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(
      id,
      updateUserDto,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Hapus User',
    description:
      'Menghapus user berdasarkan ID.',
  })
  @ApiParam({
    name: 'id',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'User berhasil dihapus.',
  })
  @ApiResponse({
    status: 404,
    description: 'User tidak ditemukan.',
  })
  @ResponseMessage('User berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.usersService.remove(id);
  }
}