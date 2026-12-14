import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { Task, TaskFormValues } from '../types/task';

const initialTasks: Task[] = [
  { id: '1', title: 'Lab1', subject: 'Мобильная разработка', priority: 'high', isCompleted: false },
  { id: '2', title: 'Решить задачи по матрицам', subject: 'Математика', priority: 'medium', isCompleted: true },
  { id: '3', title: 'Прочитать главу 4', subject: 'История', priority: 'low', isCompleted: false },
];

interface TasksContextValue {
  tasks: Task[];
  getTaskById: (id: string) => Task | undefined;
  addTask: (values: TaskFormValues) => void;
  updateTask: (id: string, values: TaskFormValues) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const getTaskById = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks]
  );

  const addTask = useCallback((values: TaskFormValues) => {
    const newTask: Task = {
      id: String(Date.now()),
      ...values,
      isCompleted: false,
    };
    setTasks((prev) => [...prev, newTask]);
  }, []);

  const updateTask = useCallback((id: string, values: TaskFormValues) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...values } : task))
    );
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const value = useMemo<TasksContextValue>(
    () => ({ tasks, getTaskById, addTask, updateTask, toggleTask, deleteTask }),
    [tasks, getTaskById, addTask, updateTask, toggleTask, deleteTask]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks должен использоваться внутри TasksProvider');
  }
  return context;
}
