import { router } from 'expo-router';
import TaskForm from '../../../src/components/task/TaskForm';
import Screen from '../../../src/components/ui/Screen';
import { useCreateTask } from '../../../src/features/tasks/useTasksQuery';
import { CreateTaskInput } from '../../../src/types/task';

export default function NewTaskScreen() {
  const createTask = useCreateTask();

  const handleSubmit = (values: CreateTaskInput) => {
    createTask.mutate(values, { onSuccess: () => router.back() });
  };

  return (
    <Screen scroll>
      <TaskForm
        submitLabel={createTask.isPending ? 'Сохранение…' : 'Добавить'}
        isSubmitting={createTask.isPending}
        onSubmit={handleSubmit}
      />
    </Screen>
  );
}
