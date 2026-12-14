import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AppButton from '../../src/components/ui/AppButton';
import NotFoundView from '../../src/components/ui/NotFoundView';
import Screen from '../../src/components/ui/Screen';
import { useTasks } from '../../src/hooks/useTasks';
import { useTheme } from '../../src/context/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { TaskRouteParams } from '../../src/types/navigation';
import { PRIORITY_LABELS, STATUS_LABELS } from '../../src/types/task';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<TaskRouteParams>();
  const { getTaskById, toggleTaskStatus } = useTasks();
  const { colors } = useTheme();

  const task = getTaskById(id);

  if (!task) {
    return <NotFoundView />;
  }

  return (
    <Screen scroll>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Предмет</Text>
        <Text style={[styles.value, { color: colors.text }]}>{task.subject}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Приоритет</Text>
        <Text style={[styles.value, { color: colors.text }]}>{PRIORITY_LABELS[task.priority]}</Text>

        <Text style={[styles.label, { color: colors.textSecondary }]}>Статус</Text>
        <Text style={[styles.value, { color: colors.text }]}>{STATUS_LABELS[task.status]}</Text>

        {task.dueDate ? (
          <>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Срок</Text>
            <Text style={[styles.value, { color: colors.text }]}>{task.dueDate}</Text>
          </>
        ) : null}
      </View>

      <AppButton
        title={task.status === 'completed' ? 'Вернуть в работу' : 'Отметить выполненной'}
        variant="success"
        onPress={() => toggleTaskStatus(task.id)}
        style={styles.btn}
      />
      <AppButton
        title="Редактировать"
        onPress={() => router.push({ pathname: '/task/edit/[id]', params: { id: task.id } })}
        style={styles.btn}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 10, padding: spacing.md, marginBottom: spacing.md },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: spacing.sm },
  label: { fontSize: 13, marginTop: spacing.sm + 4 },
  value: { fontSize: 16, marginTop: 2 },
  btn: { marginBottom: 10 },
});
