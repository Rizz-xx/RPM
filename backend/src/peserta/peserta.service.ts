import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePesertaDto } from './dto/create-peserta.dto';
import { UpdatePesertaDto } from './dto/update-peserta.dto';

@Injectable()
export class PesertaService {
  constructor(private prisma: PrismaService) {}

    async create(data: CreatePesertaDto) {
      return this.prisma.peserta.create({ data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        program_id: data.program_id,
      } });
    }

    async findAll() {
      return this.prisma.peserta.findMany({
        include: {
          programs: {
            select: {
                id: true,
                title: true,
                price: true,
            },
          }
        },
        orderBy: {
          id: 'asc',    
        },
      });
    }

    async findOne(id: number) {
    const peserta = await this.prisma.peserta.findUnique({
        where: {
        id,
      },
        include: {
            programs: {
                select: {
                    id: true,
                    title: true,
                    price: true,
                },
            },
        },
    });

    if (!peserta) {
        throw new NotFoundException('Peserta tidak ditemukan');
    }

    return peserta;
    }

    async update(id: number, data: UpdatePesertaDto) {
  const peserta = await this.prisma.peserta.findUnique({
    where: {
      id,
    },
  });

  if (!peserta) {
    throw new NotFoundException('Peserta tidak ditemukan');
  }

  return this.prisma.peserta.update({
    where: {
      id,
    },
    data: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      program_id: data.program_id,
    },
  });
}

async remove(id: number) {
    console.log('Service remove id =', id);
  const peserta = await this.prisma.peserta.findUnique({
    where: {
      id,
    },
  });

  if (!peserta) {
    throw new NotFoundException('Peserta tidak ditemukan');
  }

  return this.prisma.peserta.delete({
    where: {
      id,
    },
  });
}
}