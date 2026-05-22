import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, scoreColor, spacing, typography } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  latestScore: number | null;
  previousScore: number | null;
  severity?: string | null;
  sessionId: string | null;
};

/** EP-04 US-04-02 — SHS hero with deltas vs last observation. */
export function ShsHeroCard({ latestScore, previousScore, severity, sessionId }: Props) {
  const deltaLast =
    latestScore != null && previousScore != null ? latestScore - previousScore : null;

  if (latestScore == null) {
    return (
      <View style={styles.card}>
        <Text variant="h2">Skin Health Score</Text>
        <Text variant="body" color={colors.textSecondary} style={styles.empty}>
          Take your first check-in to see your baseline score and trends.
        </Text>
      </View>
    );
  }

  const deltaLabel =
    deltaLast == null
      ? 'No prior scan yet'
      : `${deltaLast >= 0 ? '+' : ''}${deltaLast.toFixed(0)} vs last`;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={!sessionId}
      onPress={() => sessionId && router.push(routes.app.report(sessionId))}
      style={({ pressed }) => [styles.card, pressed && sessionId && styles.pressed]}>
      <Text variant="caption" color={colors.textSecondary}>
        Skin Health Score
      </Text>
      <Text style={[typography.score, { color: scoreColor(latestScore), marginTop: spacing.sm }]}>
        {latestScore.toFixed(0)}
      </Text>
      {severity ? (
        <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.xs }}>
          {String(severity)}
        </Text>
      ) : null}
      <View style={styles.deltaRow}>
        <Text variant="caption" color={colors.textSecondary}>
          {deltaLabel}
        </Text>
        {sessionId ? (
          <Text variant="caption" color={colors.accent}>
            View report →
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.92 },
  empty: { marginTop: spacing.sm },
  deltaRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
