import { Injectable, NotFoundException } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { join } from 'path';

import { PrismaService } from '../prisma/prisma.service';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { buildQueryOptions } from '../common/helpers/pagination.helper';

import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';

@Injectable()
export class ProdukService {
  constructor(private prisma: PrismaService) {}

  private buildImageUrl(filename: string | null) {
    if (!filename) {
      return null;
    }

    const baseUrl =
      process.env.APP_URL || 'http://localhost:3000';

    return `${baseUrl}/uploads/produk/${filename}`;
  }

  async findAll(query: PaginationQueryDto) {
    const {
      skip,
      take,
      page,
      limit,
      orderBy,
    } = buildQueryOptions(query, [
      'id',
      'name',
      'price',
      'created_at',
    ]);

    const where = query.search
      ? {
          OR: [
            {
              name: {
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

    const [produk, total] = await Promise.all([
      this.prisma.produk.findMany({
        where,
        orderBy,
        skip,
        take,
      }),

      this.prisma.produk.count({
        where,
      }),
    ]);

    return {
      data: produk.map((item) => ({
        ...item,
        image_url: this.buildImageUrl(item.image),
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
    const produk = await this.prisma.produk.findUnique({
      where: {
        id,
      },
    });

    if (!produk) {
      throw new NotFoundException(
        `Produk dengan ID ${id} tidak ditemukan`,
      );
    }

    return {
      ...produk,
      image_url: this.buildImageUrl(produk.image),
    };
  }

  async create(createProdukDto: CreateProdukDto) {
    return this.prisma.produk.create({
      data: {
        name: createProdukDto.name,
        description: createProdukDto.description,
        price: createProdukDto.price,
        image: createProdukDto.image,
      },
    });
  }

  async update(
    id: number,
    updateProdukDto: UpdateProdukDto,
  ) {
    const produk = await this.prisma.produk.findUnique({
      where: {
        id,
      },
    });

    if (!produk) {
      throw new NotFoundException(
        `Produk dengan ID ${id} tidak ditemukan`,
      );
    }

    if (
      updateProdukDto.image &&
      produk.image &&
      produk.image.trim() !== '' &&
      updateProdukDto.image !== produk.image
    ) {
      try {
        await unlink(
          join(
            process.cwd(),
            'uploads',
            'produk',
            produk.image,
          ),
        );
      } catch (error) {
        console.log(
          'Gagal menghapus gambar lama:',
          error instanceof Error ? error.message : error,
        );
      }
    }

    return this.prisma.produk.update({
      where: {
        id,
      },
      data: {
        name: updateProdukDto.name,
        description: updateProdukDto.description,
        price: updateProdukDto.price,
        image: updateProdukDto.image,
      },
    });
  }

  async remove(id: number) {
    const produk = await this.prisma.produk.findUnique({
      where: {
        id,
      },
    });

    if (!produk) {
      throw new NotFoundException(
        `Produk dengan ID ${id} tidak ditemukan`,
      );
    }

    if (produk.image && produk.image.trim() !== '') {
      try {
        await unlink(
          join(
            process.cwd(),
            'uploads',
            'produk',
            produk.image,
          ),
        );
      } catch (error) {
        console.log(
          'Gagal menghapus gambar:',
          error instanceof Error ? error.message : error,
        );
      }
    }

    return this.prisma.produk.delete({
      where: {
        id,
      },
    });
  }
}