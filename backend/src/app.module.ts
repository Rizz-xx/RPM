import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ProgramsModule } from './programs/programs.module';
import { PesertaModule } from './peserta/peserta.module';
import { ProdukModule } from './produk/produk.module';
import { GaleriModule } from './galeri/galeri.module';
import { DashboardModule } from './dashboard/dashboard.module';

console.log(join(__dirname, '..', '..', 'uploads'));

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    PrismaModule,
    UsersModule,
    AuthModule,
    ProgramsModule,
    PesertaModule,
    ProdukModule,
    GaleriModule,
    DashboardModule,
  ],
  controllers: [AppController],
})
export class AppModule {}