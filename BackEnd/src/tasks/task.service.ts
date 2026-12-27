import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { TaskRepository } from './task.repository';
import { ColumnRepository } from '../columns/column.repository';
import { CreateTaskDto, UpdateTaskDto, MoveTaskDto, ReorderTasksDto } from './dto/task.dto';

@Injectable()
export class TaskService {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly columnRepository: ColumnRepository,
  ) {}

  private async verifyColumnOwner(userId: string, columnId: string) {
    const column = await this.columnRepository.findById(columnId);
    if (!column) {
      throw new NotFoundException('Column not found');
    }
    if (column.board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }
    return column;
  }

  async createTask(userId: string, columnId: string, dto: CreateTaskDto) {
    await this.verifyColumnOwner(userId, columnId);

    const trimmedTitle = dto.title ? dto.title.trim() : '';
    if (!trimmedTitle) {
      throw new BadRequestException('Task title is required');
    }
    if (trimmedTitle.length > 200) {
      throw new BadRequestException('Task title exceeds 200 characters');
    }

    if (dto.description && dto.description.length > 5000) {
      throw new BadRequestException('Task description exceeds 5000 characters');
    }

    const maxPos = await this.taskRepository.getMaxPosition(columnId);
    const newPosition = maxPos + 1;

    return this.taskRepository.create({
      title: trimmedTitle,
      description: dto.description || null,
      dueDate: dto.dueDate || null,
      priority: dto.priority || null,
      position: newPosition,
      column: { connect: { id: columnId } },
    });
  }

  async getTaskById(userId: string, taskId: string) {
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    if (task.column.board.ownerId !== userId) {
      throw new ForbiddenException('Access denied');
    }
    return task;
  }

  async updateTask(userId: string, taskId: string, dto: UpdateTaskDto) {
    const task = await this.getTaskById(userId, taskId);

    const updateData: any = {};

    if (dto.title !== undefined) {
      const trimmedTitle = dto.title ? dto.title.trim() : '';
      if (!trimmedTitle) {
        throw new BadRequestException('Task title is required');
      }
      if (trimmedTitle.length > 200) {
        throw new BadRequestException('Task title exceeds 200 characters');
      }
      updateData.title = trimmedTitle;
    }

    if (dto.description !== undefined) {
      if (dto.description && dto.description.length > 5000) {
        throw new BadRequestException('Task description exceeds 5000 characters');
      }
      updateData.description = dto.description || null;
    }

    if (dto.dueDate !== undefined) {
      updateData.dueDate = dto.dueDate || null;
    }

    if (dto.priority !== undefined) {
      updateData.priority = dto.priority || null;
    }

    return this.taskRepository.update(task.id, updateData);
  }

  async reorderTasksInColumn(userId: string, columnId: string, dto: ReorderTasksDto) {
    await this.verifyColumnOwner(userId, columnId);

    const existingTasks = await this.taskRepository.findByColumnId(columnId);
    const existingIds = new Set(existingTasks.map((t) => t.id));

    if (dto.taskIds.length !== existingTasks.length) {
      throw new BadRequestException('Task count mismatch');
    }

    for (const id of dto.taskIds) {
      if (!existingIds.has(id)) {
        throw new BadRequestException(`Task ${id} does not belong to this column`);
      }
    }

    const updates = dto.taskIds.map((id, index) => ({
      id,
      position: index,
    }));

    await this.taskRepository.updatePositions(updates);
    return this.taskRepository.findByColumnId(columnId);
  }

  async moveTask(userId: string, taskId: string, dto: MoveTaskDto) {
    const task = await this.getTaskById(userId, taskId);
    const sourceColumnId = task.columnId;
    const destColumnId = dto.destinationColumnId;

    const destColumn = await this.verifyColumnOwner(userId, destColumnId);

    if (task.column.boardId !== destColumn.boardId) {
      throw new BadRequestException('Cannot move task between columns of different boards');
    }

    const destTasks = await this.taskRepository.findByColumnId(destColumnId);
    const filteredDestTasks = destTasks.filter((t) => t.id !== taskId);

    const insertIndex = Math.max(0, Math.min(dto.position, filteredDestTasks.length));
    filteredDestTasks.splice(insertIndex, 0, task as any);

    const updates = filteredDestTasks.map((t, idx) => ({
      id: t.id,
      position: idx,
      columnId: destColumnId,
    }));

    await this.taskRepository.updatePositions(updates);

    if (sourceColumnId !== destColumnId) {
      const sourceTasks = await this.taskRepository.findByColumnId(sourceColumnId);
      const remainingSourceTasks = sourceTasks.filter((t) => t.id !== taskId);
      const sourceUpdates = remainingSourceTasks.map((t, idx) => ({
        id: t.id,
        position: idx,
      }));
      if (sourceUpdates.length > 0) {
        await this.taskRepository.updatePositions(sourceUpdates);
      }
    }

    return this.taskRepository.findById(taskId);
  }

  async deleteTask(userId: string, taskId: string) {
    const task = await this.getTaskById(userId, taskId);
    await this.taskRepository.delete(task.id);
    return { message: 'Task deleted successfully' };
  }
}
