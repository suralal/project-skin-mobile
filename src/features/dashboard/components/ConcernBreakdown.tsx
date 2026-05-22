import { StyleSheet, View } from 'react-native';

import type { AnalysisReportDto } from '@/features/analysis/types';
import { colors, scoreColor, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  report: AnalysisReportDto | undefined;
};

/** EP-04 US-04-04 — concern row from latest report. */
export function ConcernBreakdown({ report }: Props) {
  if (!report) return null;

  const rows: { label: string; value?: number }[] = [
    { label: 'Acne', value: report.acne_score },
    { label: 'Wrinkles', value: report.wrinkle_score },
    { label: 'Oiliness', value: report.oiliness_score },
  ].filter((r) => r.value != null);

  if (rows.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text variant="h2" style={styles.title}>
        Concerns
      </Text>
      {rows.map((r) => (
        <View key={r.label} style={styles.row}>
          <Text variant="body">{r.label}</Text>
          <Text variant="body" style={{ color: scoreColor(r.value ?? 0), fontWeight: '600' }}>
            {(r.value ?? 0).toFixed(0)}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xl },
  title: { marginBottom: spacing.md },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
});
