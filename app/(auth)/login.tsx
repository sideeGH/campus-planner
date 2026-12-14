import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import AppButton from '../../src/components/ui/AppButton';
import AppInput from '../../src/components/ui/AppInput';
import Screen from '../../src/components/ui/Screen';
import { ApiError } from '../../src/api/auth';
import { useAuth } from '../../src/auth/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { getErrorMessage } from '../../src/utils/errors';
import { spacing } from '../../src/theme/spacing';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const { colors } = useTheme();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (isSubmitting) return;

    if (!login.trim() || !password.trim()) {
      setError('Введите логин и пароль.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await signIn({ login: login.trim(), password: password.trim() });
      // переход в (app) выполняет корневой layout
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 401
          ? 'Неверный логин или пароль.'
          : getErrorMessage(e)
      );
      setIsSubmitting(false);
    }
  };

  return (
    <Screen scroll>
      <AppInput
        label="Логин"
        value={login}
        onChangeText={setLogin}
        autoCapitalize="none"
        autoCorrect={false}
        editable={!isSubmitting}
      />
      <AppInput
        label="Пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        editable={!isSubmitting}
      />
      {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
      <AppButton
        title={isSubmitting ? 'Вход...' : 'Войти'}
        onPress={handleSubmit}
        disabled={isSubmitting}
        style={styles.btn}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  error: { fontSize: 14, marginBottom: spacing.sm },
  btn: { marginTop: spacing.sm },
});
