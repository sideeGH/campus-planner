import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { PRIORITY_LABELS, Task } from '../types/task';

interface Props {
  task: Task;
  onPress: (id: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onPress, onToggle, onDelete }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      style={[
        styles.card,
        { backgroundColor: colors.card },
        task.isCompleted && styles.cardDone,
      ]}
      onPress={() => onPress(task.id)}
    >
      <Text
        style={[
          styles.title,
          { color: colors.text },
          task.isCompleted && styles.titleDone,
        ]}
      >
        {task.title}
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        Предмет: {task.subject}
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        Приоритет: {PRIORITY_LABELS[task.priority]}
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        Статус: {task.isCompleted ? 'Выполнена' : 'Не выполнена'}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          style={[styles.btn, { backgroundColor: colors.success }]}
          onPress={() => onToggle(task.id)}
        >
          <Text style={[styles.btnText, { color: colors.onAccent }]}>
            {task.isCompleted ? 'Вернуть' : 'Выполнить'}
          </Text>
        </Pressable>
        <Pressable
          style={[styles.btn, { backgroundColor: colors.danger }]}
          onPress={() => onDelete(task.id)}
        >
          <Text style={[styles.btnText, { color: colors.onAccent }]}>Удалить</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  cardDone: { opacity: 0.5 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  titleDone: { textDecorationLine: 'line-through' },
  text: { fontSize: 14 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 8,
    marginTop: 4,
  },
  btnText: { fontWeight: '600' },
});
