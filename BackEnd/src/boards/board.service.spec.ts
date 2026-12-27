import { Test, TestingModule } from '@nestjs/testing';
import { BoardService } from './board.service';
import { BoardRepository } from './board.repository';
import { NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';

describe('BoardService', () => {
  let boardService: BoardService;
  let boardRepository: jest.Mocked<BoardRepository>;

  beforeEach(async () => {
    const mockBoardRepository = {
      findById: jest.fn(),
      findByOwnerId: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BoardService,
        { provide: BoardRepository, useValue: mockBoardRepository },
      ],
    }).compile();

    boardService = module.get<BoardService>(BoardService);
    boardRepository = module.get(BoardRepository);
  });

  describe('createBoard', () => {
    it('should create a board for the user', async () => {
      boardRepository.create.mockResolvedValue({
        id: 'board-1',
        title: 'Project Board',
        ownerId: 'user-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const res = await boardService.createBoard('user-1', { title: 'Project Board' });
      expect(res.id).toBe('board-1');
      expect(boardRepository.create).toHaveBeenCalledWith({
        title: 'Project Board',
        owner: { connect: { id: 'user-1' } },
      });
    });

    it('should throw BadRequestException for empty title', async () => {
      await expect(
        boardService.createBoard('user-1', { title: '   ' }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('getBoardById', () => {
    it('should return board if user is owner', async () => {
      boardRepository.findById.mockResolvedValue({
        id: 'board-1',
        title: 'Project Board',
        ownerId: 'user-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        columns: [],
      });

      const res = await boardService.getBoardById('user-1', 'board-1');
      expect(res.id).toBe('board-1');
    });

    it('should throw ForbiddenException if user is not owner', async () => {
      boardRepository.findById.mockResolvedValue({
        id: 'board-1',
        title: 'Project Board',
        ownerId: 'other-user',
        createdAt: new Date(),
        updatedAt: new Date(),
        columns: [],
      });

      await expect(
        boardService.getBoardById('user-1', 'board-1'),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
