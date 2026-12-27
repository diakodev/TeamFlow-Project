import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';
import { ConflictException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

describe('UserService', () => {
  let userService: UserService;
  let userRepository: jest.Mocked<UserRepository>;

  beforeEach(async () => {
    const mockUserRepository = {
      findById: jest.fn(),
      findByUsername: jest.fn(),
      findByEmail: jest.fn(),
      update: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        { provide: UserRepository, useValue: mockUserRepository },
      ],
    }).compile();

    userService = module.get<UserService>(UserService);
    userRepository = module.get(UserRepository);
  });

  describe('getUserProfile', () => {
    it('should return user profile', async () => {
      userRepository.findById.mockResolvedValue({
        id: 'u-1',
        username: 'alice',
        email: 'alice@example.com',
        password: 'hash',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const res = await userService.getUserProfile('u-1');
      expect(res).toEqual({
        id: 'u-1',
        username: 'alice',
        email: 'alice@example.com',
      });
    });
  });

  describe('updateUsername', () => {
    it('should update username when valid and unique', async () => {
      userRepository.findByUsername.mockResolvedValue(null);
      userRepository.update.mockResolvedValue({
        id: 'u-1',
        username: 'alice_new',
        email: 'alice@example.com',
        password: 'hash',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const res = await userService.updateUsername('u-1', { username: 'alice_new' });
      expect(res.username).toBe('alice_new');
    });

    it('should throw ConflictException if another user has the username', async () => {
      userRepository.findByUsername.mockResolvedValue({
        id: 'u-2',
        username: 'alice_new',
        email: 'bob@example.com',
        password: 'hash',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await expect(
        userService.updateUsername('u-1', { username: 'alice_new' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('updatePassword', () => {
    it('should update password when current password matches', async () => {
      const hashed = await bcrypt.hash('oldPassword', 10);
      userRepository.findById.mockResolvedValue({
        id: 'u-1',
        username: 'alice',
        email: 'alice@example.com',
        password: hashed,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      userRepository.update.mockResolvedValue({} as any);

      const res = await userService.updatePassword('u-1', {
        currentPassword: 'oldPassword',
        newPassword: 'newPassword123',
      });

      expect(res.message).toBe('Password updated successfully');
      expect(userRepository.update).toHaveBeenCalled();
    });

    it('should throw UnauthorizedException when current password does not match', async () => {
      const hashed = await bcrypt.hash('oldPassword', 10);
      userRepository.findById.mockResolvedValue({
        id: 'u-1',
        username: 'alice',
        email: 'alice@example.com',
        password: hashed,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await expect(
        userService.updatePassword('u-1', {
          currentPassword: 'wrongPassword',
          newPassword: 'newPassword123',
        }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
