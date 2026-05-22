import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

/** EP-04 US-04-09 / EP-11 — insight cards placeholder. */
export function InsightPlaceholder() {
  return (
    <View style={styles.card}>
      <Text variant="h2">Insights</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.body}>
        Plain-language “why” cards appear when we detect meaningful change. RAG chat grounding ships in EP-11.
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
