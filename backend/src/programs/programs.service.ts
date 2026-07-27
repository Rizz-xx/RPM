import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { buildQueryOptions } from '../common/helpers/pagination.helper';

import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';

@Injectable()
export class ProgramsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: PaginationQueryDto) {
    const {
      skip,
      take,
      page,
      limit,
      orderBy,
    } = buildQueryOptions(query, [
      'id',
      'title',
      'price',
      'start_date',
      'end_date',
      'created_at',
    ]);

    const where = query.search
      ? {
          OR: [
            {
              title: {
                contains: query.search,
              },
            },
            {
              description: {
                contains: query.search,
              },
            },
          ],
        }
      : {};

    const [programs, total] = await Promise.all([
      this.prisma.programs.findMany({
        where,
        orderBy,
        skip,
        take,
      }),

      this.prisma.programs.count({
        where,
      }),
    ]);

    return {
      data: programs,
      meta: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const program = await this.prisma.programs.findUnique({
      where: { id },
    });

    if (!program) {
      throw new NotFoundException(
        `Program dengan ID ${id} tidak ditemukan`,
      );
    }

    return program;
  }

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
    const program = await this.prisma.programs.findUnique({
      where: { id },
    });

    if (!program) {
      throw new NotFoundException(
        `Program dengan ID ${id} tidak ditemukan`,
      );
    }

    return this.prisma.programs.update({
      where: { id },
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
      throw new NotFoundException(
        `Program dengan ID ${id} tidak ditemukan`,
      );
    }

    return this.prisma.programs.delete({
      where: { id },
    });
  }
}