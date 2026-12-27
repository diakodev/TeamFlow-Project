import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Task, Prisma } from '@prisma/client';

@Injectable()
export class TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<(Task & { column: any }) | null> {
    return this.prisma.task.findUnique({
      where: { id },
      include: {
        column: {
          include: {
            board: true,
          },
        },
      },
    });
  }

  async findByColumnId(columnId: string): Promise<Task[]> {
    return this.prisma.task.findMany({
      where: { columnId },
      orderBy: { position: 'asc' },
    });
  }

  async getMaxPosition(columnId: string): Promise<number> {
    const aggregate = await this.prisma.task.aggregate({
      where: { columnId },
      _max: { position: true },
    });
    return aggregate._max.position ?? -1;
  }

  async create(data: Prisma.TaskCreateInput): Promise<Task> {
    return this.prisma.task.create({ data });
  }

  async update(id: string, data: Prisma.TaskUpdateInput): Promise<Task> {
    return this.prisma.task.update({
      where: { id },
      data,
    });
  }

  async updatePositions(updates: { id: string; position: number; columnId?: string }[]): Promise<void> {
    await this.prisma.$transaction(
      updates.map(({ id, position, columnId }) =>
        this.prisma.task.update({
          where: { id },
          data: {
            position,
            ...(columnId ? { column: { connect: { id: columnId } } } : {}),
          },
        }),
      ),
    );
  }

  async delete(id: string): Promise<Task> {
    return this.prisma.task.delete({
      where: { id },
    });
  }
}
