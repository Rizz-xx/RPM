import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PesertaService } from './peserta.service';
import { CreatePesertaDto } from './dto/create-peserta.dto';
import { UpdatePesertaDto } from './dto/update-peserta.dto';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@Controller('peserta')
export class PesertaController {
  constructor(private readonly pesertaService: PesertaService) {}

  @Post()
  @ResponseMessage('Peserta berhasil ditambahkan')
  async create(@Body() data: CreatePesertaDto) {
    return this.pesertaService.create(data);
  }

  @Get()
  @ResponseMessage('Data peserta berhasil diambil')
  async findAll() {
    return this.pesertaService.findAll();
  }

  @Get(':id')
  @ResponseMessage('Detail peserta berhasil diambil')
  async findOne(@Param('id') id: string) {
    return this.pesertaService.findOne(Number(id));
  }

  @Patch(':id')
  @ResponseMessage('Peserta berhasil diperbarui')
  async update(
    @Param('id') id: string,
    @Body() data: UpdatePesertaDto,
  ) {
    return this.pesertaService.update(Number(id), data);
  }

  @Delete(':id')
  @ResponseMessage('Peserta berhasil dihapus')
  async remove(@Param('id') id: string) {
    console.log('DELETE peserta with id:', id);
    return this.pesertaService.remove(Number(id));
  }
}