import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

@Injectable()
export class ProgramsService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProgramDto) {
  return this.prisma.programs.create({
    data: {
      title: data.title,
      description: data.description,
      start_date: data.start_date
        ? new Date(data.start_date)
        : null,
      end_date: data.end_date
        ? new Date(data.end_date)
        : null,
      price: data.price,
    },
  });
}

  async update(id: number, data: UpdateProgramDto) {
    return this.prisma.programs.update({
      where: {
        id,
      },
      data: {
        title: data.title,
        description: data.description,
        start_date: data.start_date
          ? new Date(data.start_date)
          : undefined,
        end_date: data.end_date
          ? new Date(data.end_date)
          : undefined,
        price: data.price,
      },
    });
  }

  async remove(id: number) {
  const program = await this.prisma.programs.findUnique({
    where: { id },
  });

  if (!program) {
    throw new NotFoundException('Program tidak ditemukan');
  }

  return this.prisma.programs.delete({
    where: { id },
  });
}

  async findAll() {
    return this.prisma.programs.findMany({
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const program = await this.prisma.programs.findUnique({
      where: {
        id,
      },
    });

    if (!program) {
      throw new NotFoundException('Program tidak ditemukan');
    }

    return program;
  }
}