import { router } from 'expo-router';
import TaskForm from '../../../src/components/task/TaskForm';
import Screen from '../../../src/components/ui/Screen';
import { useTasks } from '../../../src/hooks/useTasks';
import { CreateTaskInput } from '../../../src/types/task';

export default function NewTaskScreen() {
  const { createTask } = useTasks();

  const handleSubmit = (values: CreateTaskInput) => {
    createTask(values);
    router.back();
  };

  return (
    <Screen scroll>
      <TaskForm submitLabel="Добавить" onSubmit={handleSubmit} />
    </Screen>
  );
}
