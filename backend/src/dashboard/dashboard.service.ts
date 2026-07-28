import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getStatistics() {
    const [
      totalUsers,
      totalPrograms,
      totalProduk,
      totalGaleri,

      latestUsers,
      latestPrograms,
      latestProduk,
      latestGaleri,
    ] = await Promise.all([
      this.prisma.users.count(),

      this.prisma.programs.count(),

      this.prisma.produk.count(),

      this.prisma.galeri.count(),

      this.prisma.users.findMany({
        orderBy: {
          created_at: 'desc',
        },
        take: 5,
        select: {
          id: true,
          username: true,
          name: true,
          role: true,
          created_at: true,
        },
      }),

      this.prisma.programs.findMany({
        orderBy: {
          created_at: 'desc',
        },
        take: 5,
        select: {
          id: true,
          title: true,
          created_at: true,
        },
      }),

      this.prisma.produk.findMany({
        orderBy: {
          created_at: 'desc',
        },
        take: 5,
        select: {
          id: true,
          name: true,
          image: true,
          created_at: true,
        },
      }),

      this.prisma.galeri.findMany({
        orderBy: {
          created_at: 'desc',
        },
        take: 5,
        select: {
          id: true,
          title: true,
          filename: true,
          created_at: true,
        },
      }),
    ]);

    const baseUrl =
      process.env.APP_URL || 'http://localhost:3000';

    return {
      statistics: {
        total_users: totalUsers,
        total_programs: totalPrograms,
        total_produk: totalProduk,
        total_galeri: totalGaleri,
      },

      latest_users: latestUsers,

      latest_programs: latestPrograms,

      latest_produk: latestProduk.map((item) => ({
        ...item,
        image_url: item.image
          ? `${baseUrl}/uploads/produk/${item.image}`
          : null,
      })),

      latest_galeri: latestGaleri.map((item) => ({
        ...item,
        image_url: item.filename
          ? `${baseUrl}/uploads/galeri/${item.filename}`
          : null,
      })),
    };
  }
}