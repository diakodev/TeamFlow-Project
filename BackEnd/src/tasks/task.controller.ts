import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { TaskService } from './task.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { CreateTaskDto, UpdateTaskDto, MoveTaskDto, ReorderTasksDto } from './dto/task.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post('columns/:columnId/tasks')
  async createTask(
    @CurrentUser('id') userId: string,
    @Param('columnId') columnId: string,
    @Body() dto: CreateTaskDto,
  ) {
    return this.taskService.createTask(userId, columnId, dto);
  }

  @Get('tasks/:id')
  async getTaskById(
    @CurrentUser('id') userId: string,
    @Param('id') taskId: string,
  ) {
    return this.taskService.getTaskById(userId, taskId);
  }

  @Patch('tasks/:id')
  async updateTask(
    @CurrentUser('id') userId: string,
    @Param('id') taskId: string,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.taskService.updateTask(userId, taskId, dto);
  }

  @Post('columns/:columnId/tasks/reorder')
  async reorderTasksInColumn(
    @CurrentUser('id') userId: string,
    @Param('columnId') columnId: string,
    @Body() dto: ReorderTasksDto,
  ) {
    return this.taskService.reorderTasksInColumn(userId, columnId, dto);
  }

  @Post('tasks/:id/move')
  async moveTask(
    @CurrentUser('id') userId: string,
    @Param('id') taskId: string,
    @Body() dto: MoveTaskDto,
  ) {
    return this.taskService.moveTask(userId, taskId, dto);
  }

  @Delete('tasks/:id')
  async deleteTask(
    @CurrentUser('id') userId: string,
    @Param('id') taskId: string,
  ) {
    return this.taskService.deleteTask(userId, taskId);
  }
}
