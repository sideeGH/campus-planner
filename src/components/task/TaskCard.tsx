import { useEffect, useState } from 'react';
import { Alert, LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  FadeInDown,
  FadeOutRight,
  interpolate,
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../../context/ThemeContext';
import { spacing } from '../../theme/spacing';
import { PRIORITY_LABELS, STATUS_LABELS, Task } from '../../types/task';
import { isOverdue } from '../../utils/task';
import AppButton from '../ui/AppButton';

const SWIPE_ACTION_THRESHOLD = 80;
const SWIPE_MAX = 120;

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

  const [expanded, setExpanded] = useState(false);

  const statusProgress = useSharedValue(done ? 1 : 0);

  useEffect(() => {
    statusProgress.value = withSpring(done ? 1 : 0);
  }, [done, statusProgress]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: interpolate(statusProgress.value, [0, 1], [1, 0.5], Extrapolation.CLAMP),
    backgroundColor: interpolateColor(
      statusProgress.value,
      [0, 1],
      [colors.card, colors.background]
    ),
  }));

  const iconStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(statusProgress.value, [0, 1], [colors.border, colors.success]),
    transform: [{ scale: interpolate(statusProgress.value, [0, 1], [1, 1.2]) }],
  }));

  const translateX = useSharedValue(0);

  const confirmDelete = () => {
    Alert.alert('Удаление', `Удалить задачу «${task.title}»?`, [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: () => onDelete(task.id) },
    ]);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onUpdate((e) => {
      translateX.value = Math.max(-SWIPE_MAX, Math.min(SWIPE_MAX, e.translationX));
    })
    .onEnd(() => {
      const x = translateX.value;
      if (x >= SWIPE_ACTION_THRESHOLD) {
        runOnJS(onToggle)(task.id);
      } else if (x <= -SWIPE_ACTION_THRESHOLD) {
        runOnJS(confirmDelete)();
      }
      translateX.value = withSpring(0);
    });

  const swipeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const rightActionStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, SWIPE_ACTION_THRESHOLD], [0, 1], Extrapolation.CLAMP),
  }));

  const leftActionStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_ACTION_THRESHOLD, 0], [1, 0], Extrapolation.CLAMP),
  }));

  const expand = useSharedValue(0);
  const contentHeight = useSharedValue(0);

  const detailsStyle = useAnimatedStyle(() => ({
    height: interpolate(expand.value, [0, 1], [0, contentHeight.value]),
    opacity: expand.value,
  }));

  const toggleDetails = () => {
    const next = !expanded;
    setExpanded(next);
    expand.value = withTiming(next ? 1 : 0, { duration: 250 });
  };

  const onContentLayout = (e: LayoutChangeEvent) => {
    contentHeight.value = e.nativeEvent.layout.height;
  };

  return (
    <Animated.View entering={FadeInDown} exiting={FadeOutRight} style={styles.wrapper}>
      <Animated.View
        style={[styles.action, styles.actionRight, { backgroundColor: colors.success }, rightActionStyle]}
      >
        <Text style={[styles.actionText, { color: colors.onAccent }]}>
          {done ? 'Вернуть' : 'Выполнить'}
        </Text>
      </Animated.View>
      <Animated.View
        style={[styles.action, styles.actionLeft, { backgroundColor: colors.danger }, leftActionStyle]}
      >
        <Text style={[styles.actionText, { color: colors.onAccent }]}>Удалить</Text>
      </Animated.View>
      <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, cardStyle, swipeStyle]}>
        <Pressable onPress={() => onPress(task.id)}>
          <View style={styles.header}>
            <Animated.View style={[styles.icon, iconStyle]}>
              <Text style={[styles.iconText, { color: colors.onAccent }]}>✓</Text>
            </Animated.View>
            <Text style={[styles.title, { color: colors.text }, done && styles.titleDone]}>
              {task.title}
            </Text>
          </View>

          <Animated.View
            style={[styles.details, detailsStyle]}
            pointerEvents={expanded ? 'auto' : 'none'}
          >
            <View style={styles.detailsContent} onLayout={onContentLayout}>
              <Text style={[styles.text, { color: colors.textSecondary }]}>
                Предмет: {task.subject}
              </Text>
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
              <AppButton
                title="Удалить"
                variant="danger"
                onPress={() => onDelete(task.id)}
                style={styles.deleteBtn}
              />
            </View>
          </Animated.View>

          <View style={styles.buttons}>
            <AppButton
              title={done ? 'Вернуть' : 'Выполнить'}
              variant="success"
              onPress={() => onToggle(task.id)}
              style={styles.btn}
            />
            <AppButton
              title={expanded ? 'Свернуть' : 'Подробнее'}
              variant="secondary"
              onPress={toggleDetails}
              style={styles.btn}
            />
          </View>
        </Pressable>
      </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 10, borderRadius: 10, overflow: 'hidden' },
  action: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  justifyContent: 'center',
  paddingHorizontal: spacing.md,
},
  actionRight: { alignItems: 'flex-start' },
  actionLeft: { alignItems: 'flex-end' },
  actionText: { fontSize: 16, fontWeight: 'bold' },
  card: { borderRadius: 10, padding: spacing.sm + 4 },
  header: { flexDirection: 'row', alignItems: 'center' },
  icon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  iconText: { fontSize: 12, fontWeight: 'bold' },
  title: { fontSize: 18, fontWeight: 'bold', flexShrink: 1 },
  titleDone: { textDecorationLine: 'line-through' },
  details: { overflow: 'hidden' },
  detailsContent: { position: 'absolute', top: 0, left: 0, right: 0, paddingTop: spacing.sm },
  text: { fontSize: 14 },
  deleteBtn: { alignSelf: 'flex-start', marginTop: spacing.sm },
  buttons: { flexDirection: 'row', marginTop: spacing.sm },
  btn: { marginRight: spacing.sm },
});
