import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import NotFoundView from '../../src/components/NotFoundView';
import { useTasks } from '../../src/context/TasksContext';
import { useTheme } from '../../src/context/ThemeContext';
import { PRIORITY_LABELS } from '../../src/types/task';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getTaskById, toggleTask } = useTasks();
  const { colors } = useTheme();

  const task = getTaskById(id);

  if (!task) {
    return <NotFoundView />;
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Предмет</Text>
        <Text style={[styles.value, { color: colors.text }]}>{task.subject}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Приоритет</Text>
        <Text style={[styles.value, { color: colors.text }]}>{PRIORITY_LABELS[task.priority]}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Статус</Text>
        <Text style={[styles.value, { color: colors.text }]}>
          {task.isCompleted ? 'Выполнена' : 'Не выполнена'}
        </Text>
      </View>

      <Pressable
        style={[styles.btn, { backgroundColor: colors.success }]}
        onPress={() => toggleTask(task.id)}
      >
        <Text style={[styles.btnText, { color: colors.onAccent }]}>
          {task.isCompleted ? 'Вернуть в работу' : 'Отметить выполненной'}
        </Text>
      </Pressable>

      <Pressable
        style={[styles.btn, { backgroundColor: colors.primary }]}
        onPress={() =>
          router.push({
            pathname: '/task/edit/[id]',
            params: { id: task.id },
          })
        }
      >
        <Text style={[styles.btnText, { color: colors.onAccent }]}>Редактировать</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  card: { borderRadius: 10, padding: 16, marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  label: { fontSize: 13, marginTop: 12 },
  value: { fontSize: 16, marginTop: 2 },
  btn: { padding: 12, borderRadius: 6, alignItems: 'center', marginBottom: 10 },
  btnText: { fontWeight: 'bold' },
});
