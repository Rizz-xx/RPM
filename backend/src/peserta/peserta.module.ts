import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { PesertaController } from './peserta.controller';
import { PesertaService } from './peserta.service';

@Module({
  imports: [PrismaModule],
  controllers: [PesertaController],
  providers: [PesertaService],
})
export class PesertaModule {}