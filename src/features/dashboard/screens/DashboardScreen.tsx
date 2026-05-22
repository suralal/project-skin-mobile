import { useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { RefreshControl, StyleSheet, View } from 'react-native';

import { fetchAnalysisHistory, fetchSessionReport } from '@/api/analysis';
import { featureFlags } from '@/core/app/featureFlags';
import { routes } from '@/core/navigation/routes';
import { queryKeys } from '@/core/query/queryKeys';
import { ActivityFeedPlaceholder } from '@/features/dashboard/components/ActivityFeedPlaceholder';
import { ConcernBreakdown } from '@/features/dashboard/components/ConcernBreakdown';
import { EnvironmentPlaceholder } from '@/features/dashboard/components/EnvironmentPlaceholder';
import { InsightPlaceholder } from '@/features/dashboard/components/InsightPlaceholder';
import { RecommendationsSection } from '@/features/dashboard/components/RecommendationsSection';
import { ShsHeroCard } from '@/features/dashboard/components/ShsHeroCard';
import { StreakPlaceholder } from '@/features/dashboard/components/StreakPlaceholder';
import { TrendSection } from '@/features/dashboard/components/TrendSection';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useAuthStore } from '@/store/authStore';
import { useIsPro } from '@/store/subscriptionStore';

export function DashboardScreen() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const isPro = useIsPro();

  const {
    data: sessions = [],
    isPending,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: queryKeys.analysis.historyDashboard,
    queryFn: () => fetchAnalysisHistory(1, 60),
  });

  const latest = sessions[0];
  const previous = sessions[1];
  const latestId = latest?.id ?? null;

  const { data: latestReport } = useQuery({
    queryKey: latestId ? queryKeys.analysis.report(latestId) : ['analysis', 'report', 'none'],
    queryFn: () => fetchSessionReport(latestId!),
    enabled: Boolean(latestId),
  });

  const hero = useMemo(
    () => ({
      latestScore: latest?.overall_score ?? null,
      previousScore: previous?.overall_score ?? null,
      severity: latest?.severity_level ?? latestReport?.severity_level ?? null,
      sessionId: latestId,
    }),
    [latest, previous, latestId, latestReport]
  );

  return (
    <Screen
      scroll
      refreshControl={
        <RefreshControl
          refreshing={isPending || isRefetching}
          onRefresh={() => {
            void refetch();
            void queryClient.invalidateQueries({ queryKey: queryKeys.exposome.root });
          }}
          tintColor={colors.accent}
        />
      }>
      <View style={styles.helloRow}>
        <Text variant="h1" style={styles.title}>
          Hello{user?.email ? `, ${user.email.split('@')[0]}` : ''}
        </Text>
        {featureFlags.subscriptions && isPro ? (
          <View style={styles.proPill} accessibilityLabel="Project skin Pro active">
            <Text variant="caption" color={colors.onAccent} style={styles.proPillText}>
              Pro
            </Text>
          </View>
        ) : null}
      </View>
      <Text variant="caption" color={colors.textSecondary} style={styles.sub}>
        EP-04 dashboard — SHS, trend strip, concerns, and tips from your latest analysis.
      </Text>

      <ShsHeroCard
        latestScore={hero.latestScore}
        previousScore={hero.previousScore}
        severity={hero.severity}
        sessionId={hero.sessionId}
      />

      <TrendSection sessions={sessions} />

      <ConcernBreakdown report={latestReport} />

      <RecommendationsSection report={latestReport} />

      <StreakPlaceholder />

      <EnvironmentPlaceholder />

      <ActivityFeedPlaceholder />

      <InsightPlaceholder />

      <View style={styles.cta}>
        <Button label="New scan" variant="secondary" onPress={() => router.push(routes.app.upload)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  helloRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  title: { flexShrink: 1 },
  proPill: {
    backgroundColor: colors.accentSolid,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
  },
  proPillText: { fontWeight: '700' },
  sub: { marginBottom: spacing.xl },
  cta: { marginTop: spacing.xl },
});
