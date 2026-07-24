import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';
import { unlink } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class ProdukService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProdukDto) {
    return this.prisma.produk.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        image: data.image,
      },
    });
  }

  async findAll() {
  const produk = await this.prisma.produk.findMany({
    orderBy: {
      id: 'desc',
    },
  });

  return produk.map((item) => ({
    ...item,
    image_url: item.image
      ? `http://localhost:3000/uploads/${item.image}`
      : null,
  }));
}

  async findOne(id: number) {
  const produk = await this.prisma.produk.findUnique({
    where: {
      id,
    },
  });

  if (!produk) {
    throw new NotFoundException('Produk tidak ditemukan');
  }

  return {
  ...produk,
  image_url: produk.image
    ? `http://localhost:3000/uploads/${produk.image}`
    : null,
  };
  }

  async update(id: number, data: UpdateProdukDto) {
  const produk = await this.prisma.produk.findUnique({
    where: {
      id,
    },
  });

  if (!produk) {
    throw new NotFoundException('Produk tidak ditemukan');
  }

  if (data.image && produk.image && data.image !== produk.image) {
    try {
      await unlink(
        join(process.cwd(), 'uploads', produk.image),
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
      name: data.name,
      description: data.description,
      price: data.price,
      image: data.image,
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
    throw new NotFoundException('Produk tidak ditemukan');
  }

  // Hapus file gambar jika produk memiliki gambar
  if (produk.image) {
    try {
      await unlink(
        join(process.cwd(), 'uploads', produk.image),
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