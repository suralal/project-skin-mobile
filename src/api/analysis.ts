import { apiClient } from '@/core/api/client';
import type {
  AnalysisHistoryItem,
  AnalysisReportDto,
  AnalysisSessionDto,
} from '@/features/analysis/types';

/** Phase 1: sync session create; API may inline `report`. */
export async function createAnalysisSession(imageId: string): Promise<AnalysisSessionDto> {
  const { data } = await apiClient.post<AnalysisSessionDto>('/analysis/sessions', { image_id: imageId });
  return data;
}

export async function uploadImageBase64(imageBase64: string): Promise<{ image_id: string }> {
  const { data } = await apiClient.post<{ image_id: string }>('/images/upload', {
    image_data: imageBase64,
  });
  return data;
}

export async function fetchAnalysisSession(sessionId: string): Promise<AnalysisSessionDto> {
  const { data } = await apiClient.get<AnalysisSessionDto>(`/analysis/sessions/${sessionId}`);
  return data;
}

export async function fetchSessionReport(sessionId: string): Promise<AnalysisReportDto> {
  const { data } = await apiClient.get<AnalysisReportDto>(`/analysis/sessions/${sessionId}/report`);
  return data;
}

function pickHistoryArray(raw: unknown): unknown[] {
  if (!raw || typeof raw !== 'object') return [];
  const o = raw as Record<string, unknown>;
  const list = (o.items ?? o.sessions ?? o.data ?? o.results ?? o.history) as unknown;
  return Array.isArray(list) ? list : [];
}

function rowToHistoryItem(row: unknown): AnalysisHistoryItem | null {
  if (!row || typeof row !== 'object') return null;
  const r = row as Record<string, unknown>;
  const id = r.id != null ? String(r.id) : null;
  if (!id) return null;
  const rep = (r.report ?? null) as Record<string, unknown> | null;
  const overallFromReport =
    rep && typeof rep.overall_score === 'number' ? (rep.overall_score as number) : undefined;
  const overall = typeof r.overall_score === 'number' ? (r.overall_score as number) : overallFromReport;
  const sevFromReport =
    rep && typeof rep.severity_level === 'string' ? (rep.severity_level as string) : undefined;
  const sev = typeof r.severity_level === 'string' ? (r.severity_level as string) : sevFromReport;
  return {
    id,
    created_at: typeof r.created_at === 'string' ? r.created_at : undefined,
    overall_score: overall,
    severity_level: sev,
  };
}

/** Paginated history — normalizes common envelope shapes. */
export async function fetchAnalysisHistory(page = 1, pageSize = 40): Promise<AnalysisHistoryItem[]> {
  const { data } = await apiClient.get<unknown>('/analysis/history', {
    params: { page, page_size: pageSize },
  });
  return pickHistoryArray(data)
    .map(rowToHistoryItem)
    .filter((x): x is AnalysisHistoryItem => x != null)
    .sort((a, b) => {
      const ta = a.created_at ? Date.parse(a.created_at) : 0;
      const tb = b.created_at ? Date.parse(b.created_at) : 0;
      return tb - ta;
    });
}
