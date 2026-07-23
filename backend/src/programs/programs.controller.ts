import { Controller, Get, Param, Post, Body, Patch, Delete } from '@nestjs/common';
import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

@Controller('programs')
export class ProgramsController {

  constructor(
    private readonly programsService: ProgramsService
  ) {}

  @Post()
  async create(@Body() data: CreateProgramDto) {
    return this.programsService.create(data);
  }

  @Get()
  async findAll() {
    return this.programsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.programsService.findOne(Number(id));
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: UpdateProgramDto) {
    return this.programsService.update(Number(id), data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.programsService.remove(Number(id));
  }
}