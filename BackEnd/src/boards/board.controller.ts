import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { CreateBoardDto, UpdateBoardDto } from './dto/board.dto';

@Controller('boards')
@UseGuards(JwtAuthGuard)
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Post()
  async createBoard(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateBoardDto,
  ) {
    return this.boardService.createBoard(userId, dto);
  }

  @Get()
  async getUserBoards(@CurrentUser('id') userId: string) {
    return this.boardService.getUserBoards(userId);
  }

  @Get(':id')
  async getBoardById(
    @CurrentUser('id') userId: string,
    @Param('id') boardId: string,
  ) {
    return this.boardService.getBoardById(userId, boardId);
  }

  @Patch(':id')
  async updateBoard(
    @CurrentUser('id') userId: string,
    @Param('id') boardId: string,
    @Body() dto: UpdateBoardDto,
  ) {
    return this.boardService.updateBoard(userId, boardId, dto);
  }

  @Delete(':id')
  async deleteBoard(
    @CurrentUser('id') userId: string,
    @Param('id') boardId: string,
  ) {
    return this.boardService.deleteBoard(userId, boardId);
  }
}
