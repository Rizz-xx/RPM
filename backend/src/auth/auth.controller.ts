import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ResponseMessage } from '../common/decorators/response-message.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Login Admin',
    description:
      'Login menggunakan username dan password untuk mendapatkan JWT Access Token.',
  })
  @ApiBody({
    type: LoginDto,
  })
  @ApiResponse({
    status: 200,
    description: 'Login berhasil.',
  })
  @ApiResponse({
    status: 401,
    description: 'Username atau password salah.',
  })
  @ResponseMessage('Login berhasil')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Profil User Login',
    description:
      'Mengambil informasi user yang sedang login berdasarkan JWT.',
  })
  @ApiResponse({
    status: 200,
    description: 'Data profil berhasil diambil.',
  })
  @ApiResponse({
    status: 401,
    description: 'Token tidak valid atau sudah kedaluwarsa.',
  })
  @ResponseMessage('Data profil berhasil diambil')
  me(@Req() req: any) {
    return this.authService.me(req.user);
  }
}