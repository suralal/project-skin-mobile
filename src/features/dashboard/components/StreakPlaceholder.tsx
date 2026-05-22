import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

/** EP-07 — streak shell on home (EP-04 US-04-06). Backend wiring later. */
export function StreakPlaceholder() {
  return (
    <View style={styles.card}>
      <Text variant="h2">Streak</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.body}>
        Routine streaks and levels land in EP-07. For now, keep a daily scan habit — we will celebrate it here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  body: { marginTop: spacing.sm },
});
