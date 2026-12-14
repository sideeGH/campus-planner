import { useMemo } from 'react';
import { Text, FlatList, Pressable, RefreshControl, StyleSheet } from 'react-native';
import { router, Stack } from 'expo-router';
import TaskCard from '../../src/components/task/TaskCard';
import AppButton from '../../src/components/ui/AppButton';
import EmptyState from '../../src/components/ui/EmptyState';
import ProgressBar from '../../src/components/ui/ProgressBar';
import Screen from '../../src/components/ui/Screen';
import { ErrorView, LoadingView } from '../../src/components/ui/StateView';
import { useTheme } from '../../src/context/ThemeContext';
import {
  useDeleteTask,
  useTasksQuery,
  useUpdateTask,
} from '../../src/features/tasks/useTasksQuery';
import { spacing } from '../../src/theme/spacing';
import { countByStatus, getCompletionRatio, sortByPriority } from '../../src/utils/task';

export default function TaskListScreen() {
  const { colors } = useTheme();
  const { data, isPending, isError, error, refetch, isRefetching } = useTasksQuery();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const tasks = data ?? [];
  const { active, completed } = countByStatus(tasks);
  const ratio = getCompletionRatio(tasks);
  const sortedTasks = useMemo(() => sortByPriority(data ?? []), [data]);

  const openTask = (id: string) => {
    router.push({ pathname: '/task/[id]', params: { id } });
  };

  const addTask = () => router.push('/task/new');

  const toggleTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    updateTask.mutate({
      id,
      input: { status: task.status === 'active' ? 'completed' : 'active' },
    });
  };

  let content;
  if (isPending) {
    content = <LoadingView />;
  } else if (isError) {
    content = <ErrorView message={error.message} onRetry={refetch} />;
  } else {
    content = (
      <>
        <Text style={[styles.stats, { color: colors.textSecondary }]}>
          Активных: {active} | Выполнено: {completed}
        </Text>

        <Text style={[styles.progressLabel, { color: colors.text }]}>
          Прогресс: {Math.round(ratio * 100)}%
        </Text>
        <ProgressBar value={ratio} />

        {updateTask.isPending || deleteTask.isPending ? (
          <Text style={[styles.stats, { color: colors.textSecondary }]}>
            {deleteTask.isPending ? 'Удаление…' : 'Сохранение…'}
          </Text>
        ) : null}

        <AppButton title="+ Добавить задачу" onPress={addTask} style={styles.addBtn} />

        <FlatList
          data={sortedTasks}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={openTask}
              onToggle={toggleTask}
              onDelete={(id) => deleteTask.mutate(id)}
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="📋"
              title="Список пока пуст"
              description="Добавьте первую задачу"
              actionLabel="Добавить"
              onAction={addTask}
            />
          }
        />
      </>
    );
  }

  return (
    <Screen>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => router.push('/settings')} hitSlop={8}>
              <Text style={[styles.headerLink, { color: colors.primary }]}>Настройки</Text>
            </Pressable>
          ),
        }}
      />
      {content}
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerLink: { fontSize: 16, fontWeight: '600', marginRight: spacing.sm },
  stats: { fontSize: 14, marginBottom: spacing.sm },
  progressLabel: { fontSize: 14, fontWeight: '600', marginBottom: spacing.xs },
  addBtn: { marginTop: spacing.md, marginBottom: spacing.sm + 4 },
});
