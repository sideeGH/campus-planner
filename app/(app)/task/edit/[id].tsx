import { router, useLocalSearchParams } from 'expo-router';
import { ApiError } from '../../../../src/api/auth';
import TaskForm from '../../../../src/components/task/TaskForm';
import NotFoundView from '../../../../src/components/ui/NotFoundView';
import Screen from '../../../../src/components/ui/Screen';
import { ErrorView, LoadingView } from '../../../../src/components/ui/StateView';
import { useTaskQuery, useUpdateTask } from '../../../../src/features/tasks/useTasksQuery';
import { getErrorMessage } from '../../../../src/utils/errors';
import { CreateTaskInput } from '../../../../src/types/task';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: task, isPending, isError, error, refetch } = useTaskQuery(id);
  const updateTask = useUpdateTask();

  if (isPending) return <LoadingView />;
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFoundView />;
    return <ErrorView message={getErrorMessage(error)} onRetry={refetch} />;
  }

  const handleSubmit = (values: CreateTaskInput) => {
    updateTask.mutate({ id: task.id, input: values }, { onSuccess: () => router.back() });
  };

  return (
    <Screen scroll>
      <TaskForm
        initialValues={{
          title: task.title,
          subject: task.subject,
          priority: task.priority,
          dueDate: task.dueDate,
        }}
        submitLabel={updateTask.isPending ? 'Сохранение…' : 'Сохранить'}
        isSubmitting={updateTask.isPending}
        onSubmit={handleSubmit}
      />
    </Screen>
  );
}
