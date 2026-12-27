import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';
import { TaskRepository } from './task.repository';
import { ColumnRepository } from '../columns/column.repository';
import { NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';

describe('TaskService', () => {
  let taskService: TaskService;
  let taskRepository: jest.Mocked<TaskRepository>;
  let columnRepository: jest.Mocked<ColumnRepository>;

  beforeEach(async () => {
    const mockTaskRepository = {
      findById: jest.fn(),
      findByColumnId: jest.fn(),
      getMaxPosition: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      updatePositions: jest.fn(),
      delete: jest.fn(),
    };

    const mockColumnRepository = {
      findById: jest.fn(),
      findByBoardId: jest.fn(),
      getMaxPosition: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      updatePositions: jest.fn(),
      delete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        { provide: TaskRepository, useValue: mockTaskRepository },
        { provide: ColumnRepository, useValue: mockColumnRepository },
      ],
    }).compile();

    taskService = module.get<TaskService>(TaskService);
    taskRepository = module.get(TaskRepository);
    columnRepository = module.get(ColumnRepository);
  });

  describe('createTask', () => {
    it('should create a task in a column when owner', async () => {
      columnRepository.findById.mockResolvedValue({
        id: 'col-1',
        title: 'Todo',
        position: 0,
        boardId: 'board-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        board: { id: 'board-1', title: 'Board', ownerId: 'u-1', createdAt: new Date(), updatedAt: new Date() },
        tasks: [],
      });

      taskRepository.getMaxPosition.mockResolvedValue(-1);
      taskRepository.create.mockResolvedValue({
        id: 'task-1',
        title: 'New Task',
        description: null,
        dueDate: null,
        priority: null,
        position: 0,
        columnId: 'col-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const res = await taskService.createTask('u-1', 'col-1', { title: 'New Task' });
      expect(res.id).toBe('task-1');
      expect(taskRepository.create).toHaveBeenCalledWith({
        title: 'New Task',
        description: null,
        dueDate: null,
        priority: null,
        position: 0,
        column: { connect: { id: 'col-1' } },
      });
    });

    it('should throw BadRequestException for empty title', async () => {
      columnRepository.findById.mockResolvedValue({
        id: 'col-1',
        title: 'Todo',
        position: 0,
        boardId: 'board-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        board: { id: 'board-1', title: 'Board', ownerId: 'u-1', createdAt: new Date(), updatedAt: new Date() },
        tasks: [],
      });

      await expect(
        taskService.createTask('u-1', 'col-1', { title: '   ' }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('updateTask', () => {
    it('should update task fields', async () => {
      taskRepository.findById.mockResolvedValue({
        id: 'task-1',
        title: 'Old Title',
        description: null,
        dueDate: null,
        priority: null,
        position: 0,
        columnId: 'col-1',
        createdAt: new Date(),
        updatedAt: new Date(),
        column: {
          id: 'col-1',
          boardId: 'board-1',
          board: { ownerId: 'u-1' },
        },
      });

      taskRepository.update.mockResolvedValue({
        id: 'task-1',
        title: 'Updated Title',
        description: 'Descr',
        dueDate: '2026-12-31',
        priority: 'High',
        position: 0,
        columnId: 'col-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const res = await taskService.updateTask('u-1', 'task-1', {
        title: 'Updated Title',
        description: 'Descr',
        dueDate: '2026-12-31',
        priority: 'High' as any,
      });

      expect(res.title).toBe('Updated Title');
      expect(res.priority).toBe('High');
    });
  });
});
