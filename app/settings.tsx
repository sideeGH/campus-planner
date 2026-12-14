import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../src/context/ThemeContext';
import { ThemeName } from '../src/types/theme';

const OPTIONS: { value: ThemeName; label: string }[] = [
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
];

export default function SettingsScreen() {
  const { theme, setTheme, colors } = useTheme();

  return (
    <View style={styles.content}>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>Тема оформления</Text>

        <View style={styles.options}>
          {OPTIONS.map((option) => {
            const active = theme === option.value;
            return (
              <Pressable
                key={option.value}
                style={[
                  styles.option,
                  { borderColor: colors.border },
                  active && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
                onPress={() => setTheme(option.value)}
              >
                <Text style={{ color: active ? colors.onAccent : colors.text, fontWeight: '600' }}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, padding: 16 },
  card: { borderRadius: 10, padding: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  options: { flexDirection: 'row', flexWrap: 'wrap' },
  option: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 8,
    marginBottom: 4,
  },
});
