import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/database/models/user.entity';
import { JwtStrategy } from './jwt.strategy';
import { JwtGuard } from './jwt.guard';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User]), PassportModule, JwtModule],
  providers: [AuthService, JwtStrategy, JwtGuard],
  exports: [JwtGuard],
  controllers: [AuthController],
})
export class AuthModule {}
