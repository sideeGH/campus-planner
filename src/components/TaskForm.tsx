import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { PRIORITY_LABELS, TaskFormValues, TaskPriority } from '../types/task';

const PRIORITIES: TaskPriority[] = ['low', 'medium', 'high'];

interface Props {
  initialValues?: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => void;
}

export default function TaskForm({ initialValues, submitLabel, onSubmit }: Props) {
  const { colors } = useTheme();
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [subject, setSubject] = useState(initialValues?.subject ?? '');
  const [priority, setPriority] = useState<TaskPriority>(
    initialValues?.priority ?? 'medium'
  );
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (title.trim() === '' || subject.trim() === '') {
      setError('Заполните название и предмет');
      return;
    }
    setError('');
    onSubmit({ title: title.trim(), subject: subject.trim(), priority });
  };

  const inputStyle = [
    styles.input,
    {
      borderColor: colors.border,
      backgroundColor: colors.inputBackground,
      color: colors.text,
    },
  ];

  return (
    <View style={[styles.form, { backgroundColor: colors.card }]}>
      <TextInput
        style={inputStyle}
        placeholder="Название задачи"
        placeholderTextColor={colors.placeholder}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={inputStyle}
        placeholder="Предмет"
        placeholderTextColor={colors.placeholder}
        value={subject}
        onChangeText={setSubject}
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

      <Pressable
        style={[styles.submitBtn, { backgroundColor: colors.primary }]}
        onPress={handleSubmit}
      >
        <Text style={[styles.submitText, { color: colors.onAccent }]}>{submitLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { borderRadius: 10, padding: 12 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  priorities: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  priorityBtn: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  error: { marginBottom: 8 },
  submitBtn: {
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitText: { fontWeight: 'bold' },
});
