import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { LoginDto, SignupDto, UserResponseDto } from './dtos/auth.dto';
import { AuthService } from './auth.service';
import { JwtGuard } from './jwt.guard';
import { plainToInstance } from 'class-transformer';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() request: SignupDto) {
    const user = await this.authService.signup(
      request.username,
      request.password,
    );
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }

  @Post('login')
  async login(@Body() req: LoginDto) {
    const token = await this.authService.login(req.username, req.password);
    return token;
  }

  @UseGuards(JwtGuard)
  @Get('profile')
  async getProfile(@Request() req: any) {
    return plainToInstance(UserResponseDto, req.user, {
      excludeExtraneousValues: true,
    });
  }
}
