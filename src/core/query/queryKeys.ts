/** Centralized TanStack Query keys — colocate extensions per feature. */
export const queryKeys = {
  auth: {
    me: ['users', 'me'] as const,
    profile: ['users', 'me', 'profile'] as const,
  },
  analysis: {
    historyDashboard: ['analysis', 'history', 'dashboard'] as const,
    history: (page: number) => ['analysis', 'history', page] as const,
    session: (id: string) => ['analysis', 'session', id] as const,
    report: (id: string) => ['analysis', 'report', id] as const,
  },
  twin: {
    me: ['twin', 'me'] as const,
  },
  exposome: {
    root: ['exposome'] as const,
    snapshot: (lat: number, lng: number) => ['exposome', 'snapshot', lat, lng] as const,
  },
} as const;
