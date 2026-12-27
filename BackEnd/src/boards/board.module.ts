import { Module } from '@nestjs/common';
import { BoardRepository } from './board.repository';
import { BoardService } from './board.service';
import { BoardController } from './board.controller';

@Module({
  providers: [BoardRepository, BoardService],
  controllers: [BoardController],
  exports: [BoardRepository, BoardService],
})
export class BoardModule {}
