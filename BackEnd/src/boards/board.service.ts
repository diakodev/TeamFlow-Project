import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { BoardRepository } from './board.repository';
import { CreateBoardDto, UpdateBoardDto } from './dto/board.dto';

@Injectable()
export class BoardService {
  constructor(private readonly boardRepository: BoardRepository) {}

  async createBoard(userId: string, dto: CreateBoardDto) {
    const trimmedTitle = dto.title ? dto.title.trim() : '';
    if (!trimmedTitle) {
      throw new BadRequestException('Board title is required');
    }

    return this.boardRepository.create({
      title: trimmedTitle,
      owner: { connect: { id: userId } },
    });
  }

  async getUserBoards(userId: string) {
    return this.boardRepository.findByOwnerId(userId);
  }

  async getBoardById(userId: string, boardId: string) {
    const board = await this.boardRepository.findById(boardId);
    if (!board) {
      throw new NotFoundException('Board not found');
    }

    if (board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return board;
  }

  async updateBoard(userId: string, boardId: string, dto: UpdateBoardDto) {
    const board = await this.getBoardById(userId, boardId);

    const trimmedTitle = dto.title ? dto.title.trim() : '';
    if (!trimmedTitle) {
      throw new BadRequestException('Board title is required');
    }

    return this.boardRepository.update(board.id, {
      title: trimmedTitle,
    });
  }

  async deleteBoard(userId: string, boardId: string) {
    const board = await this.getBoardById(userId, boardId);
    await this.boardRepository.delete(board.id);
    return { message: 'Board deleted successfully' };
  }
}
