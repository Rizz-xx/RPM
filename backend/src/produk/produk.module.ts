import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { ProdukController } from './produk.controller';
import { ProdukService } from './produk.service';

@Module({
  imports: [PrismaModule],
  controllers: [ProdukController],
  providers: [ProdukService],
})
export class ProdukModule {}