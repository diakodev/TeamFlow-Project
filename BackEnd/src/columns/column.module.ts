import { Module } from '@nestjs/common';
import { ColumnRepository } from './column.repository';
import { ColumnService } from './column.service';
import { ColumnController } from './column.controller';
import { BoardModule } from '../boards/board.module';

@Module({
  imports: [BoardModule],
  providers: [ColumnRepository, ColumnService],
  controllers: [ColumnController],
  exports: [ColumnRepository, ColumnService],
})
export class ColumnModule {}
