import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from 'src/database/models/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async login(
    userName: string,
    pass: string,
  ): Promise<{ access_token: string }> {
    const user = await this.userRepository.findOne({
      where: { userName: userName },
    });
    if (!user) {
      throw new NotFoundException('user not found');
    }

    const isMatch = await bcrypt.compare(pass, user.hash);
    if (!isMatch) {
      throw new UnauthorizedException('invalid email or password');
    }

    const payload = { username: user.userName, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload, {
        secret: this.configService.get('JWT_SECRET') as string,
      }),
    };
  }

  async signup(userName: string, pass: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { userName: userName },
    });
    if (user) {
      throw new BadRequestException('user already exists');
    }

    const salt = await bcrypt.genSalt();
    const hash = await bcrypt.hash(pass, salt);
    const newUser = await this.userRepository.save({ userName, hash });
    return newUser;
  }
}
