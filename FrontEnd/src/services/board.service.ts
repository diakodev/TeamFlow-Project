import { boardApi, columnApi, taskApi } from '../api/board.api';
import type {
  CreateBoardPayload,
  UpdateBoardPayload,
  CreateColumnPayload,
  UpdateColumnPayload,
  ReorderColumnsPayload,
  CreateTaskPayload,
  UpdateTaskPayload,
  MoveTaskPayload,
  ReorderTasksPayload,
} from '../api/board.api';

export const boardService = {
  getBoards: () => boardApi.getBoards(),

  getBoardById: (boardId: string) => boardApi.getBoardById(boardId),

  createBoard: (payload: CreateBoardPayload) => {
    const title = payload.title.trim();
    if (!title) throw new Error('Board title cannot be empty');
    return boardApi.createBoard({ title });
  },

  updateBoard: (boardId: string, payload: UpdateBoardPayload) => {
    const title = payload.title.trim();
    if (!title) throw new Error('Board title cannot be empty');
    return boardApi.updateBoard(boardId, { title });
  },

  deleteBoard: (boardId: string) => boardApi.deleteBoard(boardId),
};

export const columnService = {
  createColumn: (boardId: string, payload: CreateColumnPayload) => {
    const title = payload.title.trim();
    if (!title) throw new Error('Column title cannot be empty');
    return columnApi.createColumn(boardId, { title });
  },

  updateColumn: (columnId: string, payload: UpdateColumnPayload) => {
    const title = payload.title.trim();
    if (!title) throw new Error('Column title cannot be empty');
    return columnApi.updateColumn(columnId, { title });
  },

  reorderColumns: (boardId: string, payload: ReorderColumnsPayload) =>
    columnApi.reorderColumns(boardId, payload),

  deleteColumn: (columnId: string) => columnApi.deleteColumn(columnId),
};

export const taskService = {
  createTask: (columnId: string, payload: CreateTaskPayload) => {
    const title = payload.title.trim();
    if (!title) throw new Error('Task title cannot be empty');
    if (title.length > 200) throw new Error('Task title cannot exceed 200 characters');
    return taskApi.createTask(columnId, { ...payload, title });
  },

  getTaskById: (taskId: string) => taskApi.getTaskById(taskId),

  updateTask: (taskId: string, payload: UpdateTaskPayload) => {
    const formattedPayload = { ...payload };
    if (formattedPayload.title !== undefined) {
      formattedPayload.title = formattedPayload.title.trim();
      if (!formattedPayload.title) throw new Error('Task title cannot be empty');
      if (formattedPayload.title.length > 200) throw new Error('Task title cannot exceed 200 characters');
    }
    if (formattedPayload.description && formattedPayload.description.length > 5000) {
      throw new Error('Description cannot exceed 5000 characters');
    }
    return taskApi.updateTask(taskId, formattedPayload);
  },

  reorderTasks: (columnId: string, payload: ReorderTasksPayload) =>
    taskApi.reorderTasks(columnId, payload),

  moveTask: (taskId: string, payload: MoveTaskPayload) =>
    taskApi.moveTask(taskId, payload),

  deleteTask: (taskId: string) => taskApi.deleteTask(taskId),
};
