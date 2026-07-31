import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import {
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger';

import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

import { join } from 'path';
import * as express from 'express';

import * as fs from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Auto create upload directories
  const uploadDirs = ['./uploads/produk', './uploads/galeri'];
  uploadDirs.forEach((dir) => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  app.enableCors({
    origin: true,
    credentials: true,
  });

  // ===========================
  // Global API Prefix
  // ===========================
  app.setGlobalPrefix('api');

  const reflector = app.get(Reflector);

  app.use(
    '/uploads',
    express.static(join(process.cwd(), 'uploads')),
  );

  app.useGlobalInterceptors(
    new ResponseInterceptor(reflector),
  );

  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // ===========================
  // Swagger Configuration
  // ===========================
  const config = new DocumentBuilder()
    .setTitle('Rumah Pelatihan API')
    .setDescription(
      'Dokumentasi REST API Website Rumah Pelatihan',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(
    app,
    config,
  );

  SwaggerModule.setup('docs', app, document);

  // ===========================

  const port = process.env.PORT ?? 3000;

  await app.listen(port);

  console.log(
    `🚀 Server berjalan di http://localhost:${port}`,
  );

  console.log(
    `📘 Swagger tersedia di http://localhost:${port}/docs`,
  );
}

bootstrap();