import { Task, TaskPriority, TaskStatus } from '../types/task';

const PRIORITY_ORDER: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function countByStatus(tasks: Task[]): { active: number; completed: number } {
  const completed = tasks.filter((t) => t.status === 'completed').length;
  return { active: tasks.length - completed, completed };
}

export function sortByPriority(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
}

export function sortByDueDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (a.dueDate === b.dueDate) return 0;
    if (!a.dueDate) return 1; // без срока — в конец
    if (!b.dueDate) return -1;
    return a.dueDate < b.dueDate ? -1 : 1;
  });
}

export function filterByStatus(tasks: Task[], status: TaskStatus | 'all'): Task[] {
  return status === 'all' ? tasks : tasks.filter((t) => t.status === status);
}

export function isOverdue(task: Task, now: Date = new Date()): boolean {
  if (!task.dueDate || task.status === 'completed') return false;
  const due = new Date(task.dueDate).getTime();
  return !Number.isNaN(due) && due < now.getTime();
}

export function getCompletionRatio(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  const { completed } = countByStatus(tasks);
  return Math.min(1, Math.max(0, completed / tasks.length));
}
