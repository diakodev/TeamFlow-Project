import { apiClient } from './client';

export type Priority = 'Low' | 'Medium' | 'High';

export interface TaskResponse {
  id: string;
  title: string;
  description?: string | null;
  dueDate?: string | null;
  priority?: Priority | null;
  position: number;
  columnId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ColumnResponse {
  id: string;
  title: string;
  position: number;
  boardId: string;
  createdAt: string;
  updatedAt: string;
  tasks?: TaskResponse[];
}

export interface BoardResponse {
  id: string;
  title: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  columns?: ColumnResponse[];
}

export interface CreateBoardPayload {
  title: string;
}

export interface UpdateBoardPayload {
  title: string;
}

export interface CreateColumnPayload {
  title: string;
}

export interface UpdateColumnPayload {
  title: string;
}

export interface ReorderColumnsPayload {
  columnIds: string[];
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  dueDate?: string;
  priority?: Priority;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string | null;
  dueDate?: string | null;
  priority?: Priority | null;
}

export interface MoveTaskPayload {
  destinationColumnId: string;
  position: number;
}

export interface ReorderTasksPayload {
  taskIds: string[];
}

export const boardApi = {
  getBoards: async (): Promise<BoardResponse[]> => {
    const response = await apiClient.get<BoardResponse[]>('/boards');
    return response.data;
  },

  getBoardById: async (boardId: string): Promise<BoardResponse> => {
    const response = await apiClient.get<BoardResponse>(`/boards/${boardId}`);
    return response.data;
  },

  createBoard: async (payload: CreateBoardPayload): Promise<BoardResponse> => {
    const response = await apiClient.post<BoardResponse>('/boards', payload);
    return response.data;
  },

  updateBoard: async (boardId: string, payload: UpdateBoardPayload): Promise<BoardResponse> => {
    const response = await apiClient.patch<BoardResponse>(`/boards/${boardId}`, payload);
    return response.data;
  },

  deleteBoard: async (boardId: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(`/boards/${boardId}`);
    return response.data;
  },
};

export const columnApi = {
  createColumn: async (boardId: string, payload: CreateColumnPayload): Promise<ColumnResponse> => {
    const response = await apiClient.post<ColumnResponse>(`/boards/${boardId}/columns`, payload);
    return response.data;
  },

  updateColumn: async (columnId: string, payload: UpdateColumnPayload): Promise<ColumnResponse> => {
    const response = await apiClient.patch<ColumnResponse>(`/columns/${columnId}`, payload);
    return response.data;
  },

  reorderColumns: async (boardId: string, payload: ReorderColumnsPayload): Promise<ColumnResponse[]> => {
    const response = await apiClient.post<ColumnResponse[]>(`/boards/${boardId}/columns/reorder`, payload);
    return response.data;
  },

  deleteColumn: async (columnId: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(`/columns/${columnId}`);
    return response.data;
  },
};

export const taskApi = {
  createTask: async (columnId: string, payload: CreateTaskPayload): Promise<TaskResponse> => {
    const response = await apiClient.post<TaskResponse>(`/columns/${columnId}/tasks`, payload);
    return response.data;
  },

  getTaskById: async (taskId: string): Promise<TaskResponse> => {
    const response = await apiClient.get<TaskResponse>(`/tasks/${taskId}`);
    return response.data;
  },

  updateTask: async (taskId: string, payload: UpdateTaskPayload): Promise<TaskResponse> => {
    const response = await apiClient.patch<TaskResponse>(`/tasks/${taskId}`, payload);
    return response.data;
  },

  reorderTasks: async (columnId: string, payload: ReorderTasksPayload): Promise<TaskResponse[]> => {
    const response = await apiClient.post<TaskResponse[]>(`/columns/${columnId}/tasks/reorder`, payload);
    return response.data;
  },

  moveTask: async (taskId: string, payload: MoveTaskPayload): Promise<TaskResponse> => {
    const response = await apiClient.post<TaskResponse>(`/tasks/${taskId}/move`, payload);
    return response.data;
  },

  deleteTask: async (taskId: string): Promise<{ message: string }> => {
    const response = await apiClient.delete<{ message: string }>(`/tasks/${taskId}`);
    return response.data;
  },
};
