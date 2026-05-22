import { useQuery } from '@tanstack/react-query';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { fetchSessionReport } from '@/api/analysis';
import { queryKeys } from '@/core/query/queryKeys';
import { colors, scoreColor, spacing, typography } from '@/core/theme/tokens';
import { HeatmapPlaceholder } from '@/features/analysis/components/HeatmapPlaceholder';
import type { AnalysisReportDto, RecommendationRow } from '@/features/analysis/types';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

type Props = {
  sessionId: string;
  previewUri?: string | null;
};

export function ReportDetailScreen({ sessionId, previewUri }: Props) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: queryKeys.analysis.report(sessionId),
    queryFn: () => fetchSessionReport(sessionId),
    enabled: Boolean(sessionId),
  });

  return (
    <Screen scroll>
      <Text variant="h1">Your results</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.meta}>
        Session {sessionId}
      </Text>

      {isPending ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text variant="caption" color={colors.textSecondary} style={styles.mt}>
            Loading report…
          </Text>
        </View>
      ) : null}

      {isError ? (
        <View style={styles.center}>
          <Text variant="body" color={colors.danger}>
            {(error as Error)?.message ?? 'Could not load report.'}
          </Text>
          <Pressable onPress={() => void refetch()} style={styles.mt}>
            <Text variant="caption" color={colors.accent}>
              Tap to retry
            </Text>
          </Pressable>
        </View>
      ) : null}

      {!isPending && !isError ? <ReportBody report={data} /> : null}

      <HeatmapPlaceholder imageUri={previewUri ?? null} />
    </Screen>
  );
}

function ReportBody({ report }: { report: AnalysisReportDto | undefined }) {
  if (!report || report.overall_score == null) {
    return (
      <Text variant="body" color={colors.textSecondary} style={styles.mt}>
        Report data is not available yet. Try again in a moment or re-run a scan.
      </Text>
    );
  }

  const overall = report.overall_score ?? 0;
  const sev = String(report.severity_level ?? '');

  return (
    <View style={styles.mt}>
      <View style={styles.hero}>
        <Text style={[typography.score, { color: scoreColor(overall) }]}>{overall.toFixed(0)}</Text>
        <Text variant="caption" color={colors.textSecondary}>
          Skin health score
        </Text>
        {sev ? (
          <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
            Severity: {sev}
          </Text>
        ) : null}
      </View>

      <Text variant="h2" style={styles.blockTitle}>
        Breakdown
      </Text>
      <ScoreRow label="Acne" value={report.acne_score} />
      <ScoreRow label="Wrinkles" value={report.wrinkle_score} />
      <ScoreRow label="Oiliness" value={report.oiliness_score} />

      {report.model_version ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.model}>
          Model: {report.model_version}
        </Text>
      ) : null}

      {report.recommendations && report.recommendations.length > 0 ? (
        <>
          <Text variant="h2" style={styles.blockTitle}>
            Recommendations
          </Text>
          {report.recommendations.map((r, i) => (
            <RecommendationCard key={r.id ?? String(i)} item={r} />
          ))}
        </>
      ) : null}
    </View>
  );
}

function ScoreRow({ label, value }: { label: string; value?: number }) {
  if (value == null) return null;
  return (
    <View style={styles.scoreRow}>
      <Text variant="body">{label}</Text>
      <Text variant="body" style={{ color: scoreColor(value), fontWeight: '600' }}>
        {value.toFixed(0)}
      </Text>
    </View>
  );
}

function RecommendationCard({ item }: { item: RecommendationRow }) {
  const title = item.title ?? item.category ?? 'Tip';
  const body = item.body ?? item.summary ?? '';
  return (
    <View style={styles.recCard}>
      <Text variant="body" style={{ fontWeight: '600' }}>
        {title}
      </Text>
      {body ? (
        <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
          {body}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  meta: { marginTop: spacing.sm },
  mt: { marginTop: spacing.base },
  center: { paddingVertical: spacing['3xl'], alignItems: 'center' },
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  blockTitle: { marginTop: spacing.xl, marginBottom: spacing.md },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  model: { marginTop: spacing.lg },
  recCard: {
    backgroundColor: colors.surface,
    padding: spacing.base,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
});
