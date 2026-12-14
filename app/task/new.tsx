import { ScrollView } from 'react-native';
import { router } from 'expo-router';
import TaskForm from '../../src/components/TaskForm';
import { useTasks } from '../../src/context/TasksContext';
import { TaskFormValues } from '../../src/types/task';

export default function NewTaskScreen() {
  const { addTask } = useTasks();

  const handleSubmit = (values: TaskFormValues) => {
    addTask(values);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <TaskForm submitLabel="Добавить" onSubmit={handleSubmit} />
    </ScrollView>
  );
}
