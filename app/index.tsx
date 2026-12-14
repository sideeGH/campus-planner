import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { router, Stack } from 'expo-router';
import TaskCard from '../src/components/TaskCard';
import { useTasks } from '../src/context/TasksContext';
import { useTheme } from '../src/context/ThemeContext';

export default function TaskListScreen() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const { colors } = useTheme();

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.isCompleted).length;

  const openTask = (id: string) => {
    router.push({
      pathname: '/task/[id]',
      params: { id },
    });
  };

  return (
    <View style={styles.content}>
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
        Всего задач: {totalCount} | Выполнено: {completedCount}
      </Text>

      <Pressable
        style={[styles.addBtn, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/task/new')}
      >
        <Text style={[styles.addText, { color: colors.onAccent }]}>+ Добавить задачу</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={openTask}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.textSecondary }]}>Список пока пуст</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, padding: 16 },
  headerLink: { fontSize: 16, fontWeight: '600', marginRight: 8 },
  stats: { fontSize: 14, marginBottom: 12 },
  addBtn: {
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
  },
  addText: { fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 24, fontSize: 16 },
});
