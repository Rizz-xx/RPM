import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdukDto } from './dto/create-produk.dto';
import { UpdateProdukDto } from './dto/update-produk.dto';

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
  return this.prisma.produk.findMany({
    orderBy: {
      id: 'desc',
    },
  });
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

  return produk;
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

  return this.prisma.produk.delete({
    where: {
      id,
    },
  });
  }
}