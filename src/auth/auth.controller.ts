import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Inscription' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'JWT retourné' })
  async register() {}

  @Post('login')
  @ApiOperation({ summary: 'Connexion' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'JWT retourné' })
  async login() {}
}
