import { Module } from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { ColumnModule } from '../columns/column.module';

@Module({
  imports: [ColumnModule],
  providers: [TaskRepository, TaskService],
  controllers: [TaskController],
  exports: [TaskRepository, TaskService],
})
export class TaskModule {}
