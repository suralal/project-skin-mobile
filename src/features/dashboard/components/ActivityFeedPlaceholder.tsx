import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

/** EP-04 US-04-08 — observation feed placeholder. */
export function ActivityFeedPlaceholder() {
  return (
    <View style={styles.card}>
      <Text variant="h2">Recent activity</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.body}>
        Scans, product changes, and missions will stream here. Hooked to ledger + missions in later epics.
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
