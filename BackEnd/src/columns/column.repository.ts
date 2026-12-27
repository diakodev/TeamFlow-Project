import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Column, Prisma } from '@prisma/client';

@Injectable()
export class ColumnRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<(Column & { board: any; tasks: any[] }) | null> {
    return this.prisma.column.findUnique({
      where: { id },
      include: {
        board: true,
        tasks: {
          orderBy: { position: 'asc' },
        },
      },
    });
  }

  async findByBoardId(boardId: string): Promise<Column[]> {
    return this.prisma.column.findMany({
      where: { boardId },
      orderBy: { position: 'asc' },
    });
  }

  async getMaxPosition(boardId: string): Promise<number> {
    const aggregate = await this.prisma.column.aggregate({
      where: { boardId },
      _max: { position: true },
    });
    return aggregate._max.position ?? -1;
  }

  async create(data: Prisma.ColumnCreateInput): Promise<Column> {
    return this.prisma.column.create({ data });
  }

  async update(id: string, data: Prisma.ColumnUpdateInput): Promise<Column> {
    return this.prisma.column.update({
      where: { id },
      data,
    });
  }

  async updatePositions(updates: { id: string; position: number }[]): Promise<void> {
    await this.prisma.$transaction(
      updates.map(({ id, position }) =>
        this.prisma.column.update({
          where: { id },
          data: { position },
        }),
      ),
    );
  }

  async delete(id: string): Promise<Column> {
    return this.prisma.column.delete({
      where: { id },
    });
  }
}
