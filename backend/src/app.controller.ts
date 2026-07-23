import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { PrismaService } from './prisma/prisma.service';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async home(@Req() req: any) {
    return {
      message: 'Login berhasil',
      user: req.user,
      users: await this.prisma.users.findMany(),
    };
  }
}