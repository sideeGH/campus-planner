import { View, Text, StyleSheet } from 'react-native';
import AppButton from '../../src/components/ui/AppButton';
import Screen from '../../src/components/ui/Screen';
import { useAuth } from '../../src/auth/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { spacing } from '../../src/theme/spacing';
import { ThemeName } from '../../src/types/theme';

const OPTIONS: { value: ThemeName; label: string }[] = [
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
];

export default function SettingsScreen() {
  const { theme, setTheme, colors } = useTheme();
  const { signOut } = useAuth();

  return (
    <Screen>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>Тема оформления</Text>

        <View style={styles.options}>
          {OPTIONS.map((option) => (
            <AppButton
              key={option.value}
              title={option.label}
              variant={theme === option.value ? 'primary' : 'secondary'}
              onPress={() => setTheme(option.value)}
              style={styles.option}
            />
          ))}
        </View>
      </View>

      <AppButton title="Выйти" variant="danger" onPress={signOut} style={styles.logout} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 10, padding: spacing.md },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: spacing.sm + 4 },
  options: { flexDirection: 'row', flexWrap: 'wrap' },
  logout: { marginTop: spacing.md },
  option: { marginRight: spacing.sm, marginBottom: spacing.xs },
});
