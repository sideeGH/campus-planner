import { CreateTaskInput, Task, UpdateTaskInput } from '../types/task';
import { apiRequest } from './client';

export async function getTasks(token: string): Promise<Task[]> {
  const data = await apiRequest<{ items: Task[] }>('/tasks', token);
  return data.items;
}

export async function getTaskById(id: string, token: string): Promise<Task> {
  const data = await apiRequest<{ item: Task }>(`/tasks/${encodeURIComponent(id)}`, token);
  return data.item;
}

export async function createTask(input: CreateTaskInput, token: string): Promise<Task> {
  const data = await apiRequest<{ item: Task }>('/tasks', token, { method: 'POST', body: input });
  return data.item;
}

export async function updateTask(id: string, input: UpdateTaskInput, token: string): Promise<Task> {
  const data = await apiRequest<{ item: Task }>(`/tasks/${encodeURIComponent(id)}`, token, {
    method: 'PATCH',
    body: input,
  });
  return data.item;
}

export async function deleteTask(id: string, token: string): Promise<void> {
  await apiRequest<void>(`/tasks/${encodeURIComponent(id)}`, token, { method: 'DELETE' });
}
