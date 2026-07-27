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

import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guards';

@Controller('programs')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class ProgramsController {
  constructor(
    private readonly programsService: ProgramsService,
  ) {}

  @Get()
  @ResponseMessage('Data program berhasil diambil')
  findAll(
    @Query() query: PaginationQueryDto,
  ) {
    return this.programsService.findAll(query);
  }

  @Get(':id')
  @ResponseMessage('Detail program berhasil diambil')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.programsService.findOne(id);
  }

  @Post()
  @ResponseMessage('Program berhasil dibuat')
  create(
    @Body() createProgramDto: CreateProgramDto,
  ) {
    return this.programsService.create(createProgramDto);
  }

  @Patch(':id')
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
  @ResponseMessage('Program berhasil dihapus')
  remove(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.programsService.remove(id);
  }
}