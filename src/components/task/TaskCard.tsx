import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { spacing } from '../../theme/spacing';
import { PRIORITY_LABELS, STATUS_LABELS, Task } from '../../types/task';
import { isOverdue } from '../../utils/task';
import AppButton from '../ui/AppButton';

interface Props {
  task: Task;
  onPress: (id: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onPress, onToggle, onDelete }: Props) {
  const { colors } = useTheme();
  const done = task.status === 'completed';
  const overdue = isOverdue(task);

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colors.card }, done && styles.cardDone]}
      onPress={() => onPress(task.id)}
    >
      <Text style={[styles.title, { color: colors.text }, done && styles.titleDone]}>
        {task.title}
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>Предмет: {task.subject}</Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        Приоритет: {PRIORITY_LABELS[task.priority]}
      </Text>
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        Статус: {STATUS_LABELS[task.status]}
      </Text>
      {task.dueDate ? (
        <Text style={[styles.text, { color: overdue ? colors.danger : colors.textSecondary }]}>
          Срок: {task.dueDate}
          {overdue ? ' (просрочена)' : ''}
        </Text>
      ) : null}

      <View style={styles.buttons}>
        <AppButton
          title={done ? 'Вернуть' : 'Выполнить'}
          variant="success"
          onPress={() => onToggle(task.id)}
          style={styles.btn}
        />
        <AppButton
          title="Удалить"
          variant="danger"
          onPress={() => onDelete(task.id)}
          style={styles.btn}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 10, padding: spacing.sm + 4, marginBottom: 10 },
  cardDone: { opacity: 0.5 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: spacing.xs },
  titleDone: { textDecorationLine: 'line-through' },
  text: { fontSize: 14 },
  buttons: { flexDirection: 'row', marginTop: spacing.sm },
  btn: { marginRight: spacing.sm },
});
