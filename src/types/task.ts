export type TaskStatus = 'active' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  subject: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
  dueDate?: string;
}

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'status'>;
export type UpdateTaskInput = Partial<CreateTaskInput> & {
  status?: TaskStatus;
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export const STATUS_LABELS: Record<TaskStatus, string> = {
  active: 'Не выполнена',
  completed: 'Выполнена',
};
