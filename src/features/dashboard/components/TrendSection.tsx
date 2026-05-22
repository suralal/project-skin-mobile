import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { AnalysisHistoryItem } from '@/features/analysis/types';
import { filterSessionsByWindow, type TrendWindowDays } from '@/features/dashboard/utils/trendWindow';
import { colors, scoreColor, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  sessions: AnalysisHistoryItem[];
};

const WINDOWS: { days: TrendWindowDays; label: string }[] = [
  { days: 7, label: '7d' },
  { days: 30, label: '30d' },
  { days: 90, label: '90d' },
];

/** EP-04 US-04-03 — window toggle + simple score strip (full chart when data API stabilizes). */
export function TrendSection({ sessions }: Props) {
  const [windowDays, setWindowDays] = useState<TrendWindowDays>(30);

  const filtered = useMemo(
    () => filterSessionsByWindow(sessions, windowDays).filter((s) => s.overall_score != null),
    [sessions, windowDays]
  );

  const reversed = useMemo(() => [...filtered].reverse(), [filtered]);

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text variant="h2">Trend</Text>
        <View style={styles.toggle}>
          {WINDOWS.map((w) => {
            const on = w.days === windowDays;
            return (
              <Pressable
                key={w.days}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => setWindowDays(w.days)}
                style={[styles.chip, on && styles.chipOn]}>
                <Text variant="caption" color={on ? colors.onAccent : colors.text}>
                  {w.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {reversed.length < 2 ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.hint}>
          Need at least two scans in this window to read a trend. Check in weekly for best signal.
        </Text>
      ) : (
        <View style={styles.strip}>
          {reversed.slice(-14).map((s) => {
            const v = s.overall_score ?? 0;
            const h = Math.max(8, (v / 100) * 72);
            return (
              <View key={s.id} style={styles.barWrap}>
                <View style={[styles.bar, { height: h, backgroundColor: scoreColor(v) }]} />
                <Text variant="caption" color={colors.textSecondary} numberOfLines={1} style={styles.barLabel}>
                  {s.created_at ? new Date(s.created_at).getDate() : '•'}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.xl },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  toggle: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  chipOn: { backgroundColor: colors.accentSolid, borderColor: colors.accentSolid },
  hint: { marginBottom: spacing.sm },
  strip: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, minHeight: 88, paddingTop: spacing.sm },
  barWrap: { alignItems: 'center', flex: 1, minWidth: 16 },
  bar: { width: 10, borderRadius: 4 },
  barLabel: { marginTop: 4, fontSize: 10 },
});
