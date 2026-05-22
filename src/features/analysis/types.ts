/**
 * EP-03 / Phase 1 analysis DTOs — align fields with FastAPI `AnalysisReport` when schema drifts.
 */
export type SeverityLevel = 'mild' | 'moderate' | 'severe';

export type RecommendationRow = {
  id?: string;
  title?: string;
  body?: string;
  summary?: string;
  category?: string;
};

export type AnalysisReportDto = {
  id?: string;
  overall_score?: number;
  severity_level?: SeverityLevel | string;
  acne_score?: number;
  wrinkle_score?: number;
  oiliness_score?: number;
  model_version?: string;
  recommendations?: RecommendationRow[];
  /** Future: bbox / mask payloads for true heatmap. */
  zones?: Record<string, unknown>[];
};

export type AnalysisSessionDto = {
  id: string;
  image_id?: string;
  created_at?: string;
  report?: AnalysisReportDto;
};

/** Slim row from `GET /analysis/history` for EP-04 dashboard (shape-tolerant). */
export type AnalysisHistoryItem = {
  id: string;
  created_at?: string;
  overall_score?: number;
  severity_level?: string;
};
