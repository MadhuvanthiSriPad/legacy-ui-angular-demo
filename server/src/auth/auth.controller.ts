import { Body, Controller, Get, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Post('login')
  login(@Body() body: { email?: string; password?: string; username?: string }) {
    return this.authService.login(body.email ?? body.username, body.password);
  }
}
