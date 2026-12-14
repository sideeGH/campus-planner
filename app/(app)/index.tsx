import { useMemo } from 'react';
import { Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { router, Stack } from 'expo-router';
import TaskCard from '../../src/components/task/TaskCard';
import AppButton from '../../src/components/ui/AppButton';
import EmptyState from '../../src/components/ui/EmptyState';
import ProgressBar from '../../src/components/ui/ProgressBar';
import Screen from '../../src/components/ui/Screen';
import { useTasks } from '../../src/hooks/useTasks';
import { useTheme } from '../../src/context/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { countByStatus, getCompletionRatio, sortByPriority } from '../../src/utils/task';

export default function TaskListScreen() {
  const { tasks, toggleTaskStatus, removeTask } = useTasks();
  const { colors } = useTheme();

  const { active, completed } = countByStatus(tasks);
  const ratio = getCompletionRatio(tasks);
  const sortedTasks = useMemo(() => sortByPriority(tasks), [tasks]);

  const openTask = (id: string) => {
    router.push({ pathname: '/task/[id]', params: { id } });
  };

  const addTask = () => router.push('/task/new');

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

      <Text style={[styles.stats, { color: colors.textSecondary }]}>
        Активных: {active} | Выполнено: {completed}
      </Text>

      <Text style={[styles.progressLabel, { color: colors.text }]}>
        Прогресс: {Math.round(ratio * 100)}%
      </Text>
      <ProgressBar value={ratio} />

      <AppButton title="+ Добавить задачу" onPress={addTask} style={styles.addBtn} />

      <FlatList
        data={sortedTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={openTask}
            onToggle={toggleTaskStatus}
            onDelete={removeTask}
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
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerLink: { fontSize: 16, fontWeight: '600', marginRight: spacing.sm },
  stats: { fontSize: 14, marginBottom: spacing.sm },
  progressLabel: { fontSize: 14, fontWeight: '600', marginBottom: spacing.xs },
  addBtn: { marginTop: spacing.md, marginBottom: spacing.sm + 4 },
});
