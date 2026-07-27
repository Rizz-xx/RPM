import { Injectable, NotFoundException } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { join } from 'path';

import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { paginate } from '../common/helpers/pagination.helper';

import { CreateGaleriDto } from './dto/create-galeri.dto';
import { UpdateGaleriDto } from './dto/update-galeri.dto';

@Injectable()
export class GaleriService {
  constructor(private prisma: PrismaService) {}

  private buildImageUrl(filename: string |null) {
    if (!filename) {
      return null;
    }

    const baseUrl =
      process.env.APP_URL || 'http://localhost:3000';

    return `${baseUrl}/uploads/galeri/${filename}`;
  }

  async create(createGaleriDto: CreateGaleriDto) {
    return this.prisma.galeri.create({
      data: {
        title: createGaleriDto.title,
        filename: createGaleriDto.filename,
        caption: createGaleriDto.caption,
      },
    });
  }

  async findAll(query: PaginationQueryDto) {
    const { skip, take, page, limit } = paginate(
      query.page,
      query.limit,
    );

    const where: Prisma.galeriWhereInput = query.search
      ? {
          OR: [
            {
              title: {
                contains: query.search,
              },
            },
            {
              caption: {
                contains: query.search,
              },
            },
          ],
        }
      : {};

    const allowedSort = [
      'id',
      'title',
      'created_at',
    ];

    const sortBy = allowedSort.includes(query.sortBy ?? '')
      ? query.sortBy!
      : 'created_at';

    const sortOrder =
      query.sortOrder === 'asc' ? 'asc' : 'desc';

    const [galeri, total] = await Promise.all([
      this.prisma.galeri.findMany({
        where,
        skip,
        take,
        orderBy: {
          [sortBy]: sortOrder,
        } as any,
      }),

      this.prisma.galeri.count({
        where,
      }),
    ]);

    return {
      data: galeri.map((item) => ({
        ...item,
        image_url: this.buildImageUrl(item.filename),
      })),
      meta: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const galeri = await this.prisma.galeri.findUnique({
      where: {
        id,
      },
    });

    if (!galeri) {
      throw new NotFoundException(
        `Galeri dengan ID ${id} tidak ditemukan`,
      );
    }

    return {
      ...galeri,
      image_url: this.buildImageUrl(galeri.filename),
    };
  }

  async update(
    id: number,
    updateGaleriDto: UpdateGaleriDto,
  ) {
    const galeri = await this.prisma.galeri.findUnique({
      where: {
        id,
      },
    });

    if (!galeri) {
      throw new NotFoundException(
        `Galeri dengan ID ${id} tidak ditemukan`,
      );
    }

    if (
      updateGaleriDto.filename &&
      galeri.filename &&
      updateGaleriDto.filename !== galeri.filename
    ) {
      try {
        await unlink(
          join(
            process.cwd(),
            'uploads',
            'galeri',
            galeri.filename,
          ),
        );
      } catch (error) {
        console.log(
          'Gagal menghapus gambar lama:',
          error instanceof Error
            ? error.message
            : error,
        );
      }
    }

    return this.prisma.galeri.update({
      where: {
        id,
      },
      data: {
        title: updateGaleriDto.title,
        filename: updateGaleriDto.filename,
        caption: updateGaleriDto.caption,
      },
    });
  }

  async remove(id: number) {
    const galeri = await this.prisma.galeri.findUnique({
      where: {
        id,
      },
    });

    if (!galeri) {
      throw new NotFoundException(
        `Galeri dengan ID ${id} tidak ditemukan`,
      );
    }

    if (galeri.filename) {
      try {
        await unlink(
          join(
            process.cwd(),
            'uploads',
            'galeri',
            galeri.filename,
          ),
        );
      } catch (error) {
        console.log(
          'Gagal menghapus gambar:',
          error instanceof Error
            ? error.message
            : error,
        );
      }
    }

    return this.prisma.galeri.delete({
      where: {
        id,
      },
    });
  }
}