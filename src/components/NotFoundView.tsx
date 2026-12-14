import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

interface Props {
  message?: string;
}

export default function NotFoundView({ message = 'Задача не найдена' }: Props) {
  const { colors } = useTheme();

  const goToList = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
      <Pressable
        style={[styles.btn, { backgroundColor: colors.primary }]}
        onPress={goToList}
      >
        <Text style={[styles.btnText, { color: colors.onAccent }]}>К списку задач</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { fontSize: 18, marginBottom: 16, textAlign: 'center' },
  btn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 6 },
  btnText: { fontWeight: 'bold' },
});
