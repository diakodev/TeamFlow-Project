import React, { useState } from 'react';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import type { TaskResponse, Priority } from '../api/board.api';
import { Flag, Calendar, Plus, MoreVertical, Trash2, Edit2, Check, X } from 'lucide-react';

interface TaskCardProps {
  task: TaskResponse;
  index: number;
  onClick: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, index, onClick }) => {
  const priorityColor = (p?: Priority | null) => {
    switch (p) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return null;
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`
            bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs hover:shadow-md transition-all cursor-pointer space-y-2 select-none group
            ${snapshot.isDragging ? 'rotate-2 shadow-lg ring-2 ring-indigo-500/50' : ''}
          `}
        >
          <div className="text-sm font-medium text-slate-800 line-clamp-2 leading-snug">
            {task.title}
          </div>

          {(task.priority || task.dueDate) && (
            <div className="flex items-center space-x-2 pt-1 text-xs">
              {task.priority && (
                <span
                  className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-md font-semibold border ${priorityColor(
                    task.priority,
                  )}`}
                >
                  <Flag className="w-3 h-3" />
                  <span>{task.priority}</span>
                </span>
              )}

              {task.dueDate && (
                <span className="inline-flex items-center space-x-1 text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-md">
                  <Calendar className="w-3 h-3" />
                  <span>{task.dueDate}</span>
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
};

interface ColumnContainerProps {
  column: {
    id: string;
    title: string;
    tasks?: TaskResponse[];
  };
  index: number;
  onRenameColumn: (columnId: string, newTitle: string) => Promise<void>;
  onDeleteColumn: (columnId: string) => Promise<void>;
  onCreateTask: (columnId: string, title: string) => Promise<void>;
  onTaskClick: (task: TaskResponse) => void;
}

export const ColumnContainer: React.FC<ColumnContainerProps> = ({
  column,
  index,
  onRenameColumn,
  onDeleteColumn,
  onCreateTask,
  onTaskClick,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleInput, setTitleInput] = useState(column.title);
  const [showMenu, setShowMenu] = useState(false);
  const [showConfirmDeleteColumn, setShowConfirmDeleteColumn] = useState(false);

  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [createTaskError, setCreateTaskError] = useState<string | null>(null);

  const handleSaveTitle = async () => {
    if (titleInput.trim() && titleInput.trim() !== column.title) {
      await onRenameColumn(column.id, titleInput.trim());
    } else {
      setTitleInput(column.title);
    }
    setIsEditingTitle(false);
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setCreateTaskError(null);
    try {
      await onCreateTask(column.id, newTaskTitle.trim());
      setNewTaskTitle('');
      setIsAddingTask(false);
    } catch (err: any) {
      setCreateTaskError(err.message || 'Failed to create task');
    }
  };

  return (
    <Draggable draggableId={column.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className="w-72 sm:w-80 flex-shrink-0 bg-slate-100/80 rounded-xl border border-slate-200/80 flex flex-col max-h-full shadow-xs"
        >
          <div
            {...provided.dragHandleProps}
            className="p-3 flex items-center justify-between border-b border-slate-200/60 bg-white/50 rounded-t-xl"
          >
            {isEditingTitle ? (
              <div className="flex items-center space-x-1 flex-1 mr-2">
                <input
                  type="text"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full px-2 py-1 text-sm border border-indigo-400 rounded-md focus:outline-hidden bg-white"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
                />
                <button
                  type="button"
                  onClick={handleSaveTitle}
                  className="p-1 text-green-600 hover:bg-green-50 rounded-md"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTitleInput(column.title);
                    setIsEditingTitle(false);
                  }}
                  className="p-1 text-slate-400 hover:bg-slate-100 rounded-md"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-800 text-sm">{column.title}</h3>
                <span className="text-xs font-semibold px-2 py-0.5 bg-slate-200 text-slate-600 rounded-full">
                  {column.tasks?.length || 0}
                </span>
              </div>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-200/50"
                aria-label="Column menu"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {showMenu && (
                <div className="absolute right-0 top-8 z-20 w-44 bg-white border border-slate-200 rounded-lg shadow-md py-1 text-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      setIsEditingTitle(true);
                    }}
                    className="w-full text-left px-3 py-1.5 flex items-center space-x-2 hover:bg-slate-50 text-slate-700"
                  >
                    <Edit2 className="w-4 h-4 text-slate-400" />
                    <span>Rename Column</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowMenu(false);
                      setShowConfirmDeleteColumn(true);
                    }}
                    className="w-full text-left px-3 py-1.5 flex items-center space-x-2 hover:bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Column</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {showConfirmDeleteColumn && (
            <div className="m-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs space-y-2">
              <p className="font-medium text-red-700">
                Delete "{column.title}" and all its {column.tasks?.length || 0} tasks permanently?
              </p>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowConfirmDeleteColumn(false)}
                  className="px-2 py-1 bg-white border border-slate-300 rounded-md font-medium text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteColumn(column.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded-md font-medium hover:bg-red-700"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          )}

          <Droppable droppableId={column.id} type="TASK">
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`p-2 flex-1 overflow-y-auto space-y-2 min-h-[120px] transition-colors ${
                  snapshot.isDraggingOver ? 'bg-indigo-50/50' : ''
                }`}
              >
                {column.tasks && column.tasks.length > 0 ? (
                  column.tasks.map((task, idx) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      index={idx}
                      onClick={() => onTaskClick(task)}
                    />
                  ))
                ) : (
                  <div className="text-center py-6 text-xs text-slate-400 font-medium">
                    No tasks in this column
                  </div>
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>

          <div className="p-2 border-t border-slate-200/60 bg-white/30 rounded-b-xl">
            {isAddingTask ? (
              <form onSubmit={handleCreateTask} className="space-y-2">
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder="Enter task title..."
                  className="w-full px-3 py-1.5 text-sm border border-indigo-400 rounded-md focus:outline-hidden bg-white shadow-xs"
                  autoFocus
                />
                {createTaskError && (
                  <p className="text-xs text-red-500">{createTaskError}</p>
                )}
                <div className="flex items-center space-x-2 justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingTask(false);
                      setNewTaskTitle('');
                    }}
                    className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-200 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-md shadow-xs"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsAddingTask(true)}
                className="w-full flex items-center justify-center space-x-1 py-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-200/60 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Task</span>
              </button>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};
