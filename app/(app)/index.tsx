import { useMemo, useState } from 'react';
import { Text, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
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
import { TaskStatus } from '../../src/types/task';
import { getErrorMessage } from '../../src/utils/errors';
import {
  countByStatus,
  filterByStatus,
  getCompletionRatio,
  sortByDueDate,
  sortByPriority,
} from '../../src/utils/task';

type StatusFilter = TaskStatus | 'all';
type SortMode = 'priority' | 'dueDate';

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
];

const SORTS: { value: SortMode; label: string }[] = [
  { value: 'priority', label: 'По приоритету' },
  { value: 'dueDate', label: 'По сроку' },
];

export default function TaskListScreen() {
  const { colors } = useTheme();
  const { data, isPending, isError, error, refetch } = useTasksQuery();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const [filter, setFilter] = useState<StatusFilter>('all');
  const [sort, setSort] = useState<SortMode>('priority');
  const [refreshing, setRefreshing] = useState(false);

  const tasks = data ?? [];
  const { active, completed } = countByStatus(tasks);
  const ratio = getCompletionRatio(tasks);

  const visibleTasks = useMemo(() => {
    const filtered = filterByStatus(data ?? [], filter);
    return sort === 'priority' ? sortByPriority(filtered) : sortByDueDate(filtered);
  }, [data, filter, sort]);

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

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  let content;
  if (isPending) {
    content = <LoadingView />;
  } else if (isError) {
    content = <ErrorView message={getErrorMessage(error)} onRetry={refetch} />;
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

        <View style={styles.row}>
          {FILTERS.map((item) => (
            <AppButton
              key={item.value}
              title={item.label}
              variant={filter === item.value ? 'primary' : 'secondary'}
              onPress={() => setFilter(item.value)}
              style={styles.chip}
            />
          ))}
        </View>

        <View style={styles.row}>
          {SORTS.map((item) => (
            <AppButton
              key={item.value}
              title={item.label}
              variant={sort === item.value ? 'primary' : 'secondary'}
              onPress={() => setSort(item.value)}
              style={styles.chip}
            />
          ))}
        </View>

        {updateTask.isPending || deleteTask.isPending ? (
          <Text style={[styles.stats, { color: colors.textSecondary }]}>
            {deleteTask.isPending ? 'Удаление…' : 'Сохранение…'}
          </Text>
        ) : null}

        <AppButton title="+ Добавить задачу" onPress={addTask} style={styles.addBtn} />

        <FlatList
          data={visibleTasks}
          keyExtractor={(item) => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={openTask}
              onToggle={toggleTask}
              onDelete={(id) => deleteTask.mutate(id)}
            />
          )}
          ListEmptyComponent={
            tasks.length > 0 ? (
              <EmptyState
                icon="🔍"
                title="Нет подходящих задач"
                description="Измените фильтр"
              />
            ) : (
              <EmptyState
                icon="📋"
                title="Список пока пуст"
                description="Добавьте первую задачу"
                actionLabel="Добавить"
                onAction={addTask}
              />
            )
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
  row: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.sm },
  chip: { marginRight: spacing.sm, marginBottom: spacing.xs },
  addBtn: { marginTop: spacing.sm, marginBottom: spacing.sm + 4 },
});
