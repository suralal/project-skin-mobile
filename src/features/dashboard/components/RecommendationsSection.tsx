import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import type { AnalysisReportDto } from '@/features/analysis/types';
import { featureFlags } from '@/core/app/featureFlags';
import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { useIsPro } from '@/store/subscriptionStore';

type Props = {
  report: AnalysisReportDto | undefined;
};

/** EP-04 / EP-06 / EP-13 — tips from report; Pro shows more when monetization flag is on. */
export function RecommendationsSection({ report }: Props) {
  const list = report?.recommendations ?? [];
  const subs = featureFlags.subscriptions;
  const isPro = useIsPro();
  const limit = !subs ? 4 : isPro ? 6 : 4;

  if (list.length === 0) return null;

  const showProUpsell = subs && !isPro;

  return (
    <View style={styles.section}>
      <Text variant="h2" style={styles.title}>
        {"Today's tips"}
      </Text>
      {list.slice(0, limit).map((r, i) => (
        <View key={r.id ?? String(i)} style={styles.card}>
          <Text variant="body" style={{ fontWeight: '600' }}>
            {r.title ?? r.category ?? 'Recommendation'}
          </Text>
          {r.body || r.summary ? (
            <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
              {r.body ?? r.summary}
            </Text>
          ) : null}
        </View>
      ))}
      {showProUpsell && list.length > limit ? (
        <View style={styles.proCard}>
          <Text variant="body" style={{ fontWeight: '600' }}>
            More tips with Pro
          </Text>
          <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
            You have {list.length - limit} additional recommendations in this report. Pro unlocks the full set on
            Home once billing is connected.
          </Text>
          <Button
            label="View Pro in Settings"
            variant="secondary"
            style={{ marginTop: spacing.md }}
            onPress={() => router.push(routes.app.settings)}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xl },
  title: { marginBottom: spacing.md },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  proCard: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.accent,
    marginTop: spacing.sm,
  },
});
