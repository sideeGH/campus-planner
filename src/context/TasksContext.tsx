import { createContext, ReactNode, useCallback, useMemo, useState } from 'react';
import { CreateTaskInput, Task, UpdateTaskInput } from '../types/task';

const initialTasks: Task[] = [
  { id: '1', title: 'Lab1', subject: 'Мобильная разработка', priority: 'high', status: 'active', createdAt: '2026-09-01T10:00:00.000Z' },
  { id: '2', title: 'Решить задачи по матрицам', subject: 'Математика', priority: 'medium', status: 'completed', createdAt: '2026-09-02T10:00:00.000Z' },
  { id: '3', title: 'Прочитать главу 4', subject: 'История', priority: 'low', status: 'active', createdAt: '2026-09-03T10:00:00.000Z' },
];

export interface TasksContextValue {
  tasks: Task[];
  getTaskById: (id: string) => Task | undefined;
  createTask: (input: CreateTaskInput) => void;
  updateTask: (id: string, input: UpdateTaskInput) => void;
  removeTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
}

export const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const getTaskById = useCallback(
    (id: string) => tasks.find((t) => t.id === id),
    [tasks]
  );

  const createTask = useCallback((input: CreateTaskInput) => {
    const task: Task = {
      ...input,
      id: String(Date.now()),
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, task]);
  }, []);

  const updateTask = useCallback((id: string, input: UpdateTaskInput) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...input } : t)));
  }, []);

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTaskStatus = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'active' ? 'completed' : 'active' } : t
      )
    );
  }, []);

  const value = useMemo<TasksContextValue>(
    () => ({ tasks, getTaskById, createTask, updateTask, removeTask, toggleTaskStatus }),
    [tasks, getTaskById, createTask, updateTask, removeTask, toggleTaskStatus]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
