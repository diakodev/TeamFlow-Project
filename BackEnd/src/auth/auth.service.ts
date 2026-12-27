import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../users/user.repository';
import { RegisterDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { username, email, password } = registerDto;

    const trimmedUsername = username ? username.trim() : '';
    const trimmedEmail = email ? email.trim() : '';

    if (!trimmedUsername) {
      throw new BadRequestException('Username is required');
    }
    if (!trimmedEmail) {
      throw new BadRequestException('Email is required');
    }

    const existingUsername = await this.userRepository.findByUsername(trimmedUsername);
    if (existingUsername) {
      throw new ConflictException('Username or email already in use');
    }

    const existingEmail = await this.userRepository.findByEmail(trimmedEmail);
    if (existingEmail) {
      throw new ConflictException('Username or email already in use');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await this.userRepository.create({
      username: trimmedUsername,
      email: trimmedEmail,
      password: passwordHash,
    });

    const token = this.generateToken(user.id, user.username, user.email);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const { identifier, password } = loginDto;
    const trimmedIdentifier = identifier ? identifier.trim() : '';

    if (!trimmedIdentifier || !password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.userRepository.findByEmailOrUsername(trimmedIdentifier);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(user.id, user.username, user.email);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      token,
    };
  }

  private generateToken(userId: string, username: string, email: string): string {
    const payload = { sub: userId, username, email };
    return this.jwtService.sign(payload);
  }
}
