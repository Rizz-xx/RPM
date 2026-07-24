import { Controller, Get, Param, Post, Body, Patch, Delete } from '@nestjs/common';
import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@Controller('programs')
export class ProgramsController {

  constructor(
    private readonly programsService: ProgramsService
  ) {}

  @Post()
  @ResponseMessage('Program berhasil dibuat')
  async create(@Body() data: CreateProgramDto) {
    return this.programsService.create(data);
  }

  @Get()
  @ResponseMessage('Data program berhasil diambil')
  async findAll() {
    return this.programsService.findAll();
  }

  @Get(':id')
  @ResponseMessage('Detail program berhasil diambil')
  async findOne(@Param('id') id: string) {
    return this.programsService.findOne(Number(id));
  }

  @Patch(':id')
  @ResponseMessage('Program berhasil diperbarui')
  async update(
    @Param('id') id: string,
    @Body() data: UpdateProgramDto,
  ) {
    return this.programsService.update(Number(id), data);
  }

  @Delete(':id')
  @ResponseMessage('Program berhasil dihapus')
  async remove(@Param('id') id: string) {
    return this.programsService.remove(Number(id));
  }
}