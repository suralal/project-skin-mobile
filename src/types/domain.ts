/** Domain types shared across features — extend from API DTOs as slices land. */

export type SeverityLevel = 'mild' | 'moderate' | 'severe';

export type AnalysisSessionSummary = {
  id: string;
  createdAt: string;
  overallScore: number;
  severityLevel: SeverityLevel;
};
