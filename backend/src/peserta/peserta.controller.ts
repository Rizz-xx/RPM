import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PesertaService } from './peserta.service';
import { CreatePesertaDto } from './dto/create-peserta.dto';
import { UpdatePesertaDto } from './dto/update-peserta.dto';

@Controller('peserta')
export class PesertaController {
  constructor(private readonly pesertaService: PesertaService) {}

  @Post()
  async create(@Body() data: CreatePesertaDto) {
    return this.pesertaService.create(data);
  }

  @Get()
  async findAll() {
    return this.pesertaService.findAll();
    }
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.pesertaService.findOne(Number(id));
    }
  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: UpdatePesertaDto) {
    return this.pesertaService.update(Number(id), data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    console.log('DELETE peserta with id:', id);
    return this.pesertaService.remove(Number(id));
  }
}