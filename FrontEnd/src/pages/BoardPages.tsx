import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { useBoards, useBoardDetail } from '../hooks/useBoardDetail';
import { LayoutShell } from '../components/LayoutShell';
import { ColumnContainer } from '../components/KanbanBoard';
import { TaskDetailsModal } from '../components/TaskDetailsModal';
import { BoardSkeleton } from '../components/Skeletons';
import type { TaskResponse } from '../api/board.api';
import { Plus, Trash2, Edit2, Check, X, ArrowLeft, LayoutGrid } from 'lucide-react';

export const BoardListPage: React.FC = () => {
  const { boards, isLoading, createBoard } = useBoards();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setError(null);
    try {
      const created = await createBoard({ title: newTitle.trim() });
      setNewTitle('');
      setShowCreateModal(false);
      navigate(`/boards/${created.id}`);
    } catch (err: any) {
      setError(err.message || 'Failed to create board');
    }
  };

  return (
    <LayoutShell onOpenCreateBoard={() => setShowCreateModal(true)}>
      <div className="max-w-5xl mx-auto w-full space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">My Boards</h1>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Create Board</span>
          </button>
        </div>

        {isLoading ? (
          <BoardSkeleton />
        ) : boards.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-xl p-12 text-center space-y-4">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
              <LayoutGrid className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">No boards created yet</h3>
              <p className="text-sm text-slate-500 mt-1">Get started by creating your first task board.</p>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center space-x-1.5 bg-indigo-600 text-white hover:bg-indigo-700 text-sm font-medium px-4 py-2 rounded-md transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create Board</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {boards.map((board) => (
              <div
                key={board.id}
                onClick={() => navigate(`/boards/${board.id}`)}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all cursor-pointer flex flex-col justify-between h-36 group"
              >
                <div>
                  <h2 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {board.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Created {new Date(board.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-xs font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform self-end">
                  Open Board &rarr;
                </div>
              </div>
            ))}
          </div>
        )}

        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-md p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-lg">Create New Board</h3>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">{error}</div>
              )}

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label htmlFor="board-title-input" className="block text-sm font-medium text-slate-700 mb-1">
                    Board Title *
                  </label>
                  <input
                    id="board-title-input"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Sprint Tasks, Personal Goals"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                    autoFocus
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 shadow-xs"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </LayoutShell>
  );
};

export const BoardDetailPage: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const navigate = useNavigate();

  const {
    board,
    isLoading,
    error,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
    createTask,
    updateTask,
    deleteTask,
    reorderTasks,
    moveTask,
    updateBoard,
    deleteBoard,
  } = useBoardDetail(boardId);

  const [isEditingBoardTitle, setIsEditingBoardTitle] = useState(false);
  const [boardTitleInput, setBoardTitleInput] = useState('');
  const [showConfirmDeleteBoard, setShowConfirmDeleteBoard] = useState(false);

  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState('');

  const [selectedTask, setSelectedTask] = useState<TaskResponse | null>(null);

  React.useEffect(() => {
    if (board) {
      setBoardTitleInput(board.title);
    }
  }, [board]);

  if (isLoading) {
    return (
      <LayoutShell>
        <BoardSkeleton />
      </LayoutShell>
    );
  }

  if (error || !board) {
    return (
      <LayoutShell>
        <div className="bg-red-50 border border-red-200 p-6 rounded-xl text-center space-y-4">
          <p className="text-red-700 font-medium">Board not found or access denied.</p>
          <button
            type="button"
            onClick={() => navigate('/boards')}
            className="inline-flex items-center space-x-1.5 bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Boards</span>
          </button>
        </div>
      </LayoutShell>
    );
  }

  const handleSaveBoardTitle = async () => {
    if (boardTitleInput.trim() && boardTitleInput.trim() !== board.title) {
      await updateBoard({ boardId: board.id, payload: { title: boardTitleInput.trim() } });
    } else {
      setBoardTitleInput(board.title);
    }
    setIsEditingBoardTitle(false);
  };

  const handleDeleteBoard = async () => {
    await deleteBoard(board.id);
    navigate('/boards');
  };

  const handleAddColumn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColumnTitle.trim()) return;
    await createColumn({ title: newColumnTitle.trim() });
    setNewColumnTitle('');
    setIsAddingColumn(false);
  };

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    if (type === 'COLUMN') {
      const currentColumns = [...(board.columns || [])];
      const columnIds = currentColumns.map((c) => c.id);
      columnIds.splice(source.index, 1);
      columnIds.splice(destination.index, 0, draggableId);

      await reorderColumns({ columnIds });
    } else if (type === 'TASK') {
      if (source.droppableId === destination.droppableId) {
        const column = board.columns?.find((c) => c.id === source.droppableId);
        if (!column || !column.tasks) return;

        const taskIds = column.tasks.map((t) => t.id);
        taskIds.splice(source.index, 1);
        taskIds.splice(destination.index, 0, draggableId);

        await reorderTasks({ columnId: source.droppableId, payload: { taskIds } });
      } else {
        await moveTask({
          taskId: draggableId,
          payload: {
            destinationColumnId: destination.droppableId,
            position: destination.index,
          },
        });
      }
    }
  };

  return (
    <LayoutShell>
      <div className="flex-1 flex flex-col h-full space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => navigate('/boards')}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
              title="Back to all boards"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {isEditingBoardTitle ? (
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={boardTitleInput}
                  onChange={(e) => setBoardTitleInput(e.target.value)}
                  className="px-3 py-1 text-lg font-bold border border-indigo-500 rounded-md bg-white focus:outline-hidden"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveBoardTitle()}
                />
                <button
                  type="button"
                  onClick={handleSaveBoardTitle}
                  className="p-1.5 text-green-600 hover:bg-green-50 rounded-md"
                >
                  <Check className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBoardTitleInput(board.title);
                    setIsEditingBoardTitle(false);
                  }}
                  className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-900">{board.title}</h1>
                <button
                  type="button"
                  onClick={() => setIsEditingBoardTitle(true)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
                  title="Rename Board"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setShowConfirmDeleteBoard(true)}
              className="flex items-center space-x-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 text-sm font-medium px-3 py-1.5 rounded-md transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Board</span>
            </button>
          </div>
        </div>

        {showConfirmDeleteBoard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-md p-6 space-y-4">
              <h3 className="font-bold text-red-600 text-lg">Delete Board Permanently?</h3>
              <p className="text-sm text-slate-600">
                Are you sure you want to delete board "<strong>{board.title}</strong>"? All columns and tasks inside this board will be permanently deleted.
              </p>
              <div className="flex justify-end space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmDeleteBoard(false)}
                  className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteBoard}
                  className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 shadow-xs"
                >
                  Delete Board
                </button>
              </div>
            </div>
          </div>
        )}

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="all-columns" direction="horizontal" type="COLUMN">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex-1 flex items-start space-x-4 overflow-x-auto pb-6 pt-2"
              >
                {board.columns &&
                  board.columns.map((column, idx) => (
                    <ColumnContainer
                      key={column.id}
                      column={column}
                      index={idx}
                      onRenameColumn={async (colId, title) => {
                        await updateColumn({ columnId: colId, payload: { title } });
                      }}
                      onDeleteColumn={async (colId) => {
                        await deleteColumn(colId);
                      }}
                      onCreateTask={async (colId, title) => {
                        await createTask({ columnId: colId, payload: { title } });
                      }}
                      onTaskClick={(task) => setSelectedTask(task)}
                    />
                  ))}
                {provided.placeholder}

                <div className="w-72 sm:w-80 flex-shrink-0 bg-slate-100/50 rounded-xl border border-dashed border-slate-300 p-3">
                  {isAddingColumn ? (
                    <form onSubmit={handleAddColumn} className="space-y-2">
                      <input
                        type="text"
                        value={newColumnTitle}
                        onChange={(e) => setNewColumnTitle(e.target.value)}
                        placeholder="Enter column title..."
                        className="w-full px-3 py-1.5 text-sm border border-indigo-400 rounded-md focus:outline-hidden bg-white shadow-xs"
                        autoFocus
                      />
                      <div className="flex items-center space-x-2 justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingColumn(false);
                            setNewColumnTitle('');
                          }}
                          className="px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-md"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-3 py-1 text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-md shadow-xs"
                        >
                          Add Column
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsAddingColumn(true)}
                      className="w-full flex items-center justify-center space-x-2 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Column</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <TaskDetailsModal
          task={selectedTask}
          isOpen={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={async (taskId, payload) => {
            const updated = await updateTask({ taskId, payload });
            setSelectedTask(updated);
          }}
          onDelete={async (taskId) => {
            await deleteTask(taskId);
            setSelectedTask(null);
          }}
        />
      </div>
    </LayoutShell>
  );
};
