import { Alert } from 'react-native';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ApiError } from '../../api/auth';
import * as tasksApi from '../../api/tasks';
import { useAuth } from '../../auth/AuthContext';
import { CreateTaskInput, UpdateTaskInput } from '../../types/task';
import { getErrorMessage } from '../../utils/errors';

function showError(error: Error) {
  // при 401 сессия завершается глобально, окно не нужно
  if (error instanceof ApiError && error.status === 401) return;
  Alert.alert('Ошибка', getErrorMessage(error));
}

export function useTasksQuery() {
  const { user, accessToken } = useAuth();

  return useQuery({
    queryKey: ['tasks', user?.id],
    queryFn: () => tasksApi.getTasks(accessToken!),
    enabled: Boolean(accessToken && user),
  });
}

export function useTaskQuery(id: string) {
  const { user, accessToken } = useAuth();

  return useQuery({
    queryKey: ['tasks', user?.id, id],
    queryFn: () => tasksApi.getTaskById(id, accessToken!),
    enabled: Boolean(accessToken && user && id),
  });
}

export function useCreateTask() {
  const { user, accessToken } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateTaskInput) => tasksApi.createTask(input, accessToken!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks', user?.id] }),
    onError: showError,
  });
}

export function useUpdateTask() {
  const { user, accessToken } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateTaskInput }) =>
      tasksApi.updateTask(id, input, accessToken!),
    // ключ ['tasks', userId] — префикс: обновит и список, и детали
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks', user?.id] }),
    onError: showError,
  });
}

export function useDeleteTask() {
  const { user, accessToken } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => tasksApi.deleteTask(id, accessToken!),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks', user?.id] }),
    onError: showError,
  });
}
