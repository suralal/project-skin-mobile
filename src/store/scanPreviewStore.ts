import { create } from 'zustand';

/** Last capture preview URI for EP-03 report heatmap placeholder (session-scoped UX). */
type ScanPreviewState = {
  uri: string | null;
  setUri: (uri: string | null) => void;
};

export const useScanPreviewStore = create<ScanPreviewState>((set) => ({
  uri: null,
  setUri: (uri) => set({ uri }),
}));
