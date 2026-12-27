import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { ColumnRepository } from './column.repository';
import { BoardRepository } from '../boards/board.repository';
import { CreateColumnDto, UpdateColumnDto, ReorderColumnsDto } from '../boards/dto/board.dto';

@Injectable()
export class ColumnService {
  constructor(
    private readonly columnRepository: ColumnRepository,
    private readonly boardRepository: BoardRepository,
  ) {}

  private async verifyBoardOwner(userId: string, boardId: string) {
    const board = await this.boardRepository.findById(boardId);
    if (!board) {
      throw new NotFoundException('Board not found');
    }
    if (board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }
    return board;
  }

  async createColumn(userId: string, boardId: string, dto: CreateColumnDto) {
    await this.verifyBoardOwner(userId, boardId);

    const trimmedTitle = dto.title ? dto.title.trim() : '';
    if (!trimmedTitle) {
      throw new BadRequestException('Column title is required');
    }

    const maxPos = await this.columnRepository.getMaxPosition(boardId);
    const newPosition = maxPos + 1;

    return this.columnRepository.create({
      title: trimmedTitle,
      position: newPosition,
      board: { connect: { id: boardId } },
    });
  }

  async updateColumn(userId: string, columnId: string, dto: UpdateColumnDto) {
    const column = await this.columnRepository.findById(columnId);
    if (!column) {
      throw new NotFoundException('Column not found');
    }

    if (column.board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    const trimmedTitle = dto.title ? dto.title.trim() : '';
    if (!trimmedTitle) {
      throw new BadRequestException('Column title is required');
    }

    return this.columnRepository.update(column.id, {
      title: trimmedTitle,
    });
  }

  async reorderColumns(userId: string, boardId: string, dto: ReorderColumnsDto) {
    await this.verifyBoardOwner(userId, boardId);

    const existingColumns = await this.columnRepository.findByBoardId(boardId);
    const existingIds = new Set(existingColumns.map((c) => c.id));

    if (dto.columnIds.length !== existingColumns.length) {
      throw new BadRequestException('Column count mismatch');
    }

    for (const id of dto.columnIds) {
      if (!existingIds.has(id)) {
        throw new BadRequestException(`Column ${id} does not belong to this board`);
      }
    }

    const updates = dto.columnIds.map((id, index) => ({
      id,
      position: index,
    }));

    await this.columnRepository.updatePositions(updates);
    return this.columnRepository.findByBoardId(boardId);
  }

  async deleteColumn(userId: string, columnId: string) {
    const column = await this.columnRepository.findById(columnId);
    if (!column) {
      throw new NotFoundException('Column not found');
    }

    if (column.board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.columnRepository.delete(column.id);
    return { message: 'Column deleted successfully' };
  }
}
