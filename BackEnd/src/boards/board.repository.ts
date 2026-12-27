import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Board, Prisma } from '@prisma/client';

@Injectable()
export class BoardRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<(Board & { columns: any[] }) | null> {
    return this.prisma.board.findUnique({
      where: { id },
      include: {
        columns: {
          orderBy: { position: 'asc' },
          include: {
            tasks: {
              orderBy: { position: 'asc' },
            },
          },
        },
      },
    });
  }

  async findByOwnerId(ownerId: string): Promise<Board[]> {
    return this.prisma.board.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: Prisma.BoardCreateInput): Promise<Board> {
    return this.prisma.board.create({ data });
  }

  async update(id: string, data: Prisma.BoardUpdateInput): Promise<Board> {
    return this.prisma.board.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<Board> {
    return this.prisma.board.delete({
      where: { id },
    });
  }
}
