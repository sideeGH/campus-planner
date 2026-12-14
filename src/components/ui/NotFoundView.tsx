import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { spacing } from '../../theme/spacing';
import EmptyState from './EmptyState';

interface Props {
  message?: string;
}

export default function NotFoundView({ message = 'Задача не найдена' }: Props) {
  const goToList = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <EmptyState title={message} icon="🔍" actionLabel="К списку задач" onAction={goToList} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: spacing.lg },
});
