import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { UpdateUsernameDto, UpdateEmailDto, UpdatePasswordDto } from '../auth/dto/auth.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  async getProfile(@CurrentUser('id') userId: string) {
    return this.userService.getUserProfile(userId);
  }

  @Patch('me/username')
  async updateUsername(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateUsernameDto,
  ) {
    return this.userService.updateUsername(userId, dto);
  }

  @Patch('me/email')
  async updateEmail(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateEmailDto,
  ) {
    return this.userService.updateEmail(userId, dto);
  }

  @Patch('me/password')
  async updatePassword(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdatePasswordDto,
  ) {
    return this.userService.updatePassword(userId, dto);
  }
}
