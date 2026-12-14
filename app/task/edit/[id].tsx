import { router, useLocalSearchParams } from 'expo-router';
import TaskForm from '../../../src/components/task/TaskForm';
import NotFoundView from '../../../src/components/ui/NotFoundView';
import Screen from '../../../src/components/ui/Screen';
import { useTasks } from '../../../src/hooks/useTasks';
import { TaskRouteParams } from '../../../src/types/navigation';
import { CreateTaskInput } from '../../../src/types/task';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<TaskRouteParams>();
  const { getTaskById, updateTask } = useTasks();

  const task = getTaskById(id);

  if (!task) {
    return <NotFoundView />;
  }

  const handleSubmit = (values: CreateTaskInput) => {
    updateTask(task.id, values);
    router.back();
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
        submitLabel="Сохранить"
        onSubmit={handleSubmit}
      />
    </Screen>
  );
}
