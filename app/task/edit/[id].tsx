import { ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import NotFoundView from '../../../src/components/NotFoundView';
import TaskForm from '../../../src/components/TaskForm';
import { useTasks } from '../../../src/context/TasksContext';
import { TaskFormValues } from '../../../src/types/task';

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTaskById, updateTask } = useTasks();

  const task = getTaskById(id);

  if (!task) {
    return <NotFoundView />;
  }

  const handleSubmit = (values: TaskFormValues) => {
    updateTask(task.id, values);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <TaskForm
        initialValues={{
          title: task.title,
          subject: task.subject,
          priority: task.priority,
        }}
        submitLabel="Сохранить"
        onSubmit={handleSubmit}
      />
    </ScrollView>
  );
}
