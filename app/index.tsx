import { useMemo } from 'react';
import { Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { router, Stack } from 'expo-router';
import TaskCard from '../src/components/task/TaskCard';
import AppButton from '../src/components/ui/AppButton';
import EmptyState from '../src/components/ui/EmptyState';
import Screen from '../src/components/ui/Screen';
import { useTasks } from '../src/hooks/useTasks';
import { useTheme } from '../src/context/ThemeContext';
import { spacing } from '../src/theme/spacing';
import { countByStatus, sortByPriority } from '../src/utils/task';

export default function TaskListScreen() {
  const { tasks, toggleTaskStatus, removeTask } = useTasks();
  const { colors } = useTheme();

  const { active, completed } = countByStatus(tasks);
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
  stats: { fontSize: 14, marginBottom: spacing.sm + 4 },
  addBtn: { marginBottom: spacing.sm + 4 },
});
