import { Controller, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ColumnService } from './column.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { CreateColumnDto, UpdateColumnDto, ReorderColumnsDto } from '../boards/dto/board.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class ColumnController {
  constructor(private readonly columnService: ColumnService) {}

  @Post('boards/:boardId/columns')
  async createColumn(
    @CurrentUser('id') userId: string,
    @Param('boardId') boardId: string,
    @Body() dto: CreateColumnDto,
  ) {
    return this.columnService.createColumn(userId, boardId, dto);
  }

  @Patch('columns/:id')
  async updateColumn(
    @CurrentUser('id') userId: string,
    @Param('id') columnId: string,
    @Body() dto: UpdateColumnDto,
  ) {
    return this.columnService.updateColumn(userId, columnId, dto);
  }

  @Post('boards/:boardId/columns/reorder')
  async reorderColumns(
    @CurrentUser('id') userId: string,
    @Param('boardId') boardId: string,
    @Body() dto: ReorderColumnsDto,
  ) {
    return this.columnService.reorderColumns(userId, boardId, dto);
  }

  @Delete('columns/:id')
  async deleteColumn(
    @CurrentUser('id') userId: string,
    @Param('id') columnId: string,
  ) {
    return this.columnService.deleteColumn(userId, columnId);
  }
}
