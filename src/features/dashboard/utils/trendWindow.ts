import type { AnalysisHistoryItem } from '@/features/analysis/types';

export type TrendWindowDays = 7 | 30 | 90;

export function filterSessionsByWindow(
  sessions: AnalysisHistoryItem[],
  days: TrendWindowDays
): AnalysisHistoryItem[] {
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return sessions.filter((s) => {
    if (!s.created_at) return true;
    const t = Date.parse(s.created_at);
    if (Number.isNaN(t)) return true;
    return t >= cutoff;
  });
}
