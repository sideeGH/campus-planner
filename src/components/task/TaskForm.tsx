import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { spacing } from '../../theme/spacing';
import { CreateTaskInput, PRIORITY_LABELS, TaskPriority } from '../../types/task';
import AppButton from '../ui/AppButton';
import AppInput from '../ui/AppInput';

const PRIORITIES: TaskPriority[] = ['low', 'medium', 'high'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

interface Props {
  initialValues?: CreateTaskInput;
  submitLabel: string;
  onSubmit: (values: CreateTaskInput) => void;
  isSubmitting?: boolean;
}

export default function TaskForm({ initialValues, submitLabel, onSubmit, isSubmitting = false }: Props) {
  const { colors } = useTheme();
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [subject, setSubject] = useState(initialValues?.subject ?? '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate ?? '');
  const [priority, setPriority] = useState<TaskPriority>(initialValues?.priority ?? 'medium');
  const [error, setError] = useState('');
  const [dateError, setDateError] = useState('');

  const handleSubmit = () => {
    if (isSubmitting) return;
    const date = dueDate.trim();
    const hasDateError = date !== '' && !DATE_RE.test(date);
    const hasError = title.trim() === '' || subject.trim() === '';

    setError(hasError ? 'Заполните название и предмет' : '');
    setDateError(hasDateError ? 'Формат: ГГГГ-ММ-ДД' : '');
    if (hasError || hasDateError) return;

    onSubmit({
      title: title.trim(),
      subject: subject.trim(),
      priority,
      dueDate: date === '' ? null : date,
    });
  };

  return (
    <View style={[styles.form, { backgroundColor: colors.card }]}>
      <AppInput label="Название" placeholder="Название задачи" value={title} onChangeText={setTitle} />
      <AppInput label="Предмет" placeholder="Предмет" value={subject} onChangeText={setSubject} />
      <AppInput
        label="Срок (необязательно)"
        placeholder="2026-12-31"
        value={dueDate}
        onChangeText={setDueDate}
        error={dateError}
      />

      <View style={styles.priorities}>
        {PRIORITIES.map((value) => {
          const active = priority === value;
          return (
            <Pressable
              key={value}
              style={[
                styles.priorityBtn,
                { borderColor: colors.border },
                active && { backgroundColor: colors.primary, borderColor: colors.primary },
              ]}
              onPress={() => setPriority(value)}
            >
              <Text style={{ color: active ? colors.onAccent : colors.text }}>
                {PRIORITY_LABELS[value]}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {error !== '' && <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>}

      <AppButton title={submitLabel} onPress={handleSubmit} disabled={isSubmitting} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { borderRadius: 10, padding: spacing.sm + 4 },
  priorities: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.sm },
  priorityBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: spacing.sm + 4,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  error: { marginBottom: spacing.sm },
});
