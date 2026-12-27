import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from './user.repository';
import { UpdateUsernameDto, UpdateEmailDto, UpdatePasswordDto } from '../auth/dto/auth.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getUserProfile(userId: string) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return {
      id: user.id,
      username: user.username,
      email: user.email,
    };
  }

  async updateUsername(userId: string, dto: UpdateUsernameDto) {
    const trimmedUsername = dto.username ? dto.username.trim() : '';
    if (!trimmedUsername) {
      throw new BadRequestException('Username is required');
    }

    const existingUser = await this.userRepository.findByUsername(trimmedUsername);
    if (existingUser && existingUser.id !== userId) {
      throw new ConflictException('Username already in use');
    }

    const updatedUser = await this.userRepository.update(userId, {
      username: trimmedUsername,
    });

    return {
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
    };
  }

  async updateEmail(userId: string, dto: UpdateEmailDto) {
    const trimmedEmail = dto.email ? dto.email.trim() : '';
    if (!trimmedEmail) {
      throw new BadRequestException('Email is required');
    }

    const existingUser = await this.userRepository.findByEmail(trimmedEmail);
    if (existingUser && existingUser.id !== userId) {
      throw new ConflictException('Email already in use');
    }

    const updatedUser = await this.userRepository.update(userId, {
      email: trimmedEmail,
    });

    return {
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
    };
  }

  async updatePassword(userId: string, dto: UpdatePasswordDto) {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isCurrentPasswordValid = await bcrypt.compare(dto.currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Current password is incorrect');
    }

    const newPasswordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.userRepository.update(userId, {
      password: newPasswordHash,
    });

    return { message: 'Password updated successfully' };
  }
}
