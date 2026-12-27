import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import type { TaskResponse, Priority } from '../api/board.api';
import { X, Calendar, Flag, Trash2, Edit2, AlertTriangle } from 'lucide-react';

const taskSchema = yup.object().shape({
  title: yup
    .string()
    .required('Task title is required')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: yup
    .string()
    .max(5000, 'Description cannot exceed 5000 characters')
    .nullable()
    .transform((value) => (value === '' ? null : value)),
  dueDate: yup
    .string()
    .nullable()
    .transform((value) => (value === '' ? null : value)),
  priority: yup
    .mixed<Priority>()
    .oneOf(['Low', 'Medium', 'High', null] as any, 'Invalid priority')
    .nullable()
    .transform((value) => (value === '' ? null : value)),
});

interface TaskDetailsModalProps {
  task: TaskResponse | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (taskId: string, payload: any) => Promise<any>;
  onDelete: (taskId: string) => Promise<any>;
}

export const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
  task,
  isOpen,
  onClose,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(taskSchema),
  });

  React.useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description || '',
        dueDate: task.dueDate || '',
        priority: task.priority || null,
      });
    }
  }, [task, reset]);

  if (!isOpen || !task) return null;

  const handleFormSubmit = async (data: any) => {
    setError(null);
    try {
      await onUpdate(task.id, {
        title: data.title,
        description: data.description || null,
        dueDate: data.dueDate || null,
        priority: data.priority || null,
      });
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to update task');
    }
  };

  const handleDeleteConfirm = async () => {
    setError(null);
    try {
      await onDelete(task.id);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to delete task');
    }
  };

  const priorityBadgeColor = (p?: Priority | null) => {
    switch (p) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Low':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg p-6 space-y-6 relative overflow-hidden">
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold text-slate-900">Task Details</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close task details modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-600">
            {error}
          </div>
        )}

        {showConfirmDelete ? (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-4">
            <div className="flex items-center space-x-2 text-red-700 font-semibold">
              <AlertTriangle className="w-5 h-5" />
              <span>Confirm Permanent Deletion</span>
            </div>
            <p className="text-sm text-red-600">
              Are you sure you want to permanently delete task "<strong>{task.title}</strong>"? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(false)}
                className="px-3 py-1.5 bg-white border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="px-3 py-1.5 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 shadow-xs"
              >
                Delete Task
              </button>
            </div>
          </div>
        ) : isEditing ? (
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div>
              <label htmlFor="edit-task-title" className="block text-sm font-medium text-slate-700 mb-1">
                Title *
              </label>
              <input
                id="edit-task-title"
                type="text"
                {...register('title')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
              />
              {errors.title && (
                <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="edit-task-description" className="block text-sm font-medium text-slate-700 mb-1">
                Description (Plain Text)
              </label>
              <textarea
                id="edit-task-description"
                rows={4}
                {...register('description')}
                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                placeholder="Optional task description..."
              />
              {errors.description && (
                <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="edit-task-duedate" className="block text-sm font-medium text-slate-700 mb-1">
                  Due Date
                </label>
                <input
                  id="edit-task-duedate"
                  type="date"
                  {...register('dueDate')}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
                {errors.dueDate && (
                  <p className="text-xs text-red-500 mt-1">{errors.dueDate.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="edit-task-priority" className="block text-sm font-medium text-slate-700 mb-1">
                  Priority
                </label>
                <select
                  id="edit-task-priority"
                  {...register('priority')}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="">None</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                {errors.priority && (
                  <p className="text-xs text-red-500 mt-1">{errors.priority.message}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 shadow-xs disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{task.title}</h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              {task.priority && (
                <div className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${priorityBadgeColor(task.priority)}`}>
                  <Flag className="w-3.5 h-3.5" />
                  <span>{task.priority} Priority</span>
                </div>
              )}

              {task.dueDate && (
                <div className="flex items-center space-x-1 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full text-xs font-medium border border-slate-200">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Due: {task.dueDate}</span>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Description</h4>
              <p className="text-sm text-slate-700 whitespace-pre-wrap bg-slate-50 p-3 rounded-lg border border-slate-100 min-h-[80px]">
                {task.description || 'No description provided.'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowConfirmDelete(true)}
                className="flex items-center space-x-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>

              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-1.5 bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-1.5 rounded-md text-sm font-medium transition-colors shadow-xs"
              >
                <Edit2 className="w-4 h-4" />
                <span>Edit Task</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
