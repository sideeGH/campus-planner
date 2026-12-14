import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AppButton from '../../../src/components/ui/AppButton';
import NotFoundView from '../../../src/components/ui/NotFoundView';
import Screen from '../../../src/components/ui/Screen';
import { ErrorView, LoadingView } from '../../../src/components/ui/StateView';
import { useTaskQuery, useUpdateTask } from '../../../src/features/tasks/useTasksQuery';
import { ApiError } from '../../../src/api/auth';
import { getErrorMessage } from '../../../src/utils/errors';
import { useTheme } from '../../../src/context/ThemeContext';
import { spacing } from '../../../src/theme/spacing';
import { PRIORITY_LABELS, STATUS_LABELS } from '../../../src/types/task';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{id: string}>();
  const { data: task, isPending, isError, error, refetch } = useTaskQuery(id);
  const updateTask = useUpdateTask();
  const { colors } = useTheme();

  if (isPending) return <LoadingView />;
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFoundView />;
    return <ErrorView message={getErrorMessage(error)} onRetry={refetch} />;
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
        title={
          updateTask.isPending
            ? 'Сохранение…'
            : task.status === 'completed'
              ? 'Вернуть в работу'
              : 'Отметить выполненной'
        }
        variant="success"
        disabled={updateTask.isPending}
        onPress={() =>
          updateTask.mutate({
            id: task.id,
            input: { status: task.status === 'completed' ? 'active' : 'completed' },
          })
        }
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
