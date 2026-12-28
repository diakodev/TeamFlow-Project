
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { boardService, columnService, taskService } from '../services/board.service';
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
  BoardResponse,
} from '../api/board.api';

export const BOARDS_QUERY_KEY = ['boards'];
export const boardDetailQueryKey = (id: string) => ['board', id];

export const useBoards = () => {
  const queryClient = useQueryClient();

  const { data: boards = [], isLoading, error } = useQuery({
    queryKey: BOARDS_QUERY_KEY,
    queryFn: () => boardService.getBoards(),
  });

  const createBoardMutation = useMutation({
    mutationFn: (payload: CreateBoardPayload) => boardService.createBoard(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOARDS_QUERY_KEY });
    },
  });

  const updateBoardMutation = useMutation({
    mutationFn: ({ boardId, payload }: { boardId: string; payload: UpdateBoardPayload }) =>
      boardService.updateBoard(boardId, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: BOARDS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(variables.boardId) });
    },
  });

  const deleteBoardMutation = useMutation({
    mutationFn: (boardId: string) => boardService.deleteBoard(boardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOARDS_QUERY_KEY });
    },
  });

  return {
    boards,
    isLoading,
    error,
    createBoard: createBoardMutation.mutateAsync,
    isCreating: createBoardMutation.isPending,
    createError: createBoardMutation.error,

    updateBoard: updateBoardMutation.mutateAsync,
    isUpdating: updateBoardMutation.isPending,
    updateError: updateBoardMutation.error,

    deleteBoard: deleteBoardMutation.mutateAsync,
    isDeleting: deleteBoardMutation.isPending,
    deleteError: deleteBoardMutation.error,
  };
};

export const useBoardDetail = (boardId: string | undefined) => {
  const queryClient = useQueryClient();

  const { data: board, isLoading, error } = useQuery({
    queryKey: boardDetailQueryKey(boardId || ''),
    queryFn: () => boardService.getBoardById(boardId!),
    enabled: !!boardId,
  });

  const updateBoardMutation = useMutation({
    mutationFn: ({ boardId, payload }: { boardId: string; payload: UpdateBoardPayload }) =>
      boardService.updateBoard(boardId, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: BOARDS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(variables.boardId) });
    },
  });

  const deleteBoardMutation = useMutation({
    mutationFn: (boardId: string) => boardService.deleteBoard(boardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOARDS_QUERY_KEY });
    },
  });

  const createColumnMutation = useMutation({
    mutationFn: (payload: CreateColumnPayload) => columnService.createColumn(boardId!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const updateColumnMutation = useMutation({
    mutationFn: ({ columnId, payload }: { columnId: string; payload: UpdateColumnPayload }) =>
      columnService.updateColumn(columnId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const deleteColumnMutation = useMutation({
    mutationFn: (columnId: string) => columnService.deleteColumn(columnId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const reorderColumnsMutation = useMutation({
    mutationFn: (payload: ReorderColumnsPayload) => columnService.reorderColumns(boardId!, payload),
    onMutate: async (newOrderPayload) => {
      await queryClient.cancelQueries({ queryKey: boardDetailQueryKey(boardId!) });
      const previousBoard = queryClient.getQueryData<BoardResponse>(boardDetailQueryKey(boardId!));

      if (previousBoard && previousBoard.columns) {
        const columnMap = new Map(previousBoard.columns.map((col) => [col.id, col]));
        const reordered = newOrderPayload.columnIds
          .map((id, idx) => {
            const col = columnMap.get(id);
            return col ? { ...col, position: idx } : null;
          })
          .filter(Boolean) as any[];

        queryClient.setQueryData<BoardResponse>(boardDetailQueryKey(boardId!), {
          ...previousBoard,
          columns: reordered,
        });
      }

      return { previousBoard };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousBoard) {
        queryClient.setQueryData(boardDetailQueryKey(boardId!), context.previousBoard);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: ({ columnId, payload }: { columnId: string; payload: CreateTaskPayload }) =>
      taskService.createTask(columnId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ taskId, payload }: { taskId: string; payload: UpdateTaskPayload }) =>
      taskService.updateTask(taskId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (taskId: string) => taskService.deleteTask(taskId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const reorderTasksMutation = useMutation({
    mutationFn: ({ columnId, payload }: { columnId: string; payload: ReorderTasksPayload }) =>
      taskService.reorderTasks(columnId, payload),
    onMutate: async ({ columnId, payload }) => {
      await queryClient.cancelQueries({ queryKey: boardDetailQueryKey(boardId!) });
      const previousBoard = queryClient.getQueryData<BoardResponse>(boardDetailQueryKey(boardId!));

      if (previousBoard && previousBoard.columns) {
        const updatedColumns = previousBoard.columns.map((col) => {
          if (col.id !== columnId || !col.tasks) return col;
          const taskMap = new Map(col.tasks.map((t) => [t.id, t]));
          const reorderedTasks = payload.taskIds
            .map((id, idx) => {
              const t = taskMap.get(id);
              return t ? { ...t, position: idx } : null;
            })
            .filter(Boolean) as any[];

          return { ...col, tasks: reorderedTasks };
        });

        queryClient.setQueryData<BoardResponse>(boardDetailQueryKey(boardId!), {
          ...previousBoard,
          columns: updatedColumns,
        });
      }

      return { previousBoard };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousBoard) {
        queryClient.setQueryData(boardDetailQueryKey(boardId!), context.previousBoard);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  const moveTaskMutation = useMutation({
    mutationFn: ({ taskId, payload }: { taskId: string; payload: MoveTaskPayload }) =>
      taskService.moveTask(taskId, payload),
    onMutate: async ({ taskId, payload }) => {
      await queryClient.cancelQueries({ queryKey: boardDetailQueryKey(boardId!) });
      const previousBoard = queryClient.getQueryData<BoardResponse>(boardDetailQueryKey(boardId!));

      if (previousBoard && previousBoard.columns) {
        let movedTask: any = null;

        const columnsWithoutTask = previousBoard.columns.map((col) => {
          const found = col.tasks?.find((t) => t.id === taskId);
          if (found) {
            movedTask = { ...found, columnId: payload.destinationColumnId };
            return {
              ...col,
              tasks: col.tasks?.filter((t) => t.id !== taskId) || [],
            };
          }
          return col;
        });

        if (movedTask) {
          const updatedColumns = columnsWithoutTask.map((col) => {
            if (col.id !== payload.destinationColumnId) return col;

            const existingTasks = [...(col.tasks || [])];
            const insertIdx = Math.max(0, Math.min(payload.position, existingTasks.length));
            existingTasks.splice(insertIdx, 0, movedTask);

            const reindexed = existingTasks.map((t, idx) => ({ ...t, position: idx }));
            return { ...col, tasks: reindexed };
          });

          queryClient.setQueryData<BoardResponse>(boardDetailQueryKey(boardId!), {
            ...previousBoard,
            columns: updatedColumns,
          });
        }
      }

      return { previousBoard };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousBoard) {
        queryClient.setQueryData(boardDetailQueryKey(boardId!), context.previousBoard);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: boardDetailQueryKey(boardId!) });
    },
  });

  return {
    board,
    isLoading,
    error,

    updateBoard: updateBoardMutation.mutateAsync,
    isUpdatingBoard: updateBoardMutation.isPending,

    deleteBoard: deleteBoardMutation.mutateAsync,
    isDeletingBoard: deleteBoardMutation.isPending,

    createColumn: createColumnMutation.mutateAsync,
    isCreatingColumn: createColumnMutation.isPending,
    createColumnError: createColumnMutation.error,

    updateColumn: updateColumnMutation.mutateAsync,
    isUpdatingColumn: updateColumnMutation.isPending,

    deleteColumn: deleteColumnMutation.mutateAsync,
    isDeletingColumn: deleteColumnMutation.isPending,

    reorderColumns: reorderColumnsMutation.mutateAsync,

    createTask: createTaskMutation.mutateAsync,
    isCreatingTask: createTaskMutation.isPending,
    createTaskError: createTaskMutation.error,

    updateTask: updateTaskMutation.mutateAsync,
    isUpdatingTask: updateTaskMutation.isPending,

    deleteTask: deleteTaskMutation.mutateAsync,
    isDeletingTask: deleteTaskMutation.isPending,

    reorderTasks: reorderTasksMutation.mutateAsync,
    moveTask: moveTaskMutation.mutateAsync,
  };
};
