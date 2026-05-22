/**
 * Local feature toggles — replace with remote config / experiments when ready.
 * Keeps half-built OmniSkin epics off production builds without deleting code.
 */
export const featureFlags = {
  /** EP-03 AI skin analysis (guided capture, report, heatmap placeholder) — implemented; toggle to hide WIP UI. */
  skinAnalysis: true,
  /** EP-04 Digital Twin & home dashboard (SHS hero, trend, concerns, placeholders for streak/env/feed/insights). */
  homeDashboard: true,
  /** EP-05 Product ledger (local list, barcode → manual add, detail/edit). */
  productLedger: true,
  /** EP-08 Exposome / environment widget (Open-Meteo; OmniSkin backend later). */
  exposome: true,
  /** EP-09 Smart notifications (local schedules + tap routing; push later). */
  smartNotifications: true,
  /** EP-10 Dermatologist connect (hub, prep checklist, external AAD links; booking later). */
  dermConnect: true,
  /** EP-11 RAG Twin chat (POST /twin/chat + offline fallback). */
  twinChat: true,
  /** EP-13 Monetization / Pro (entitlements store, Settings, gated tips; IAP later). */
  subscriptions: true,
} as const;

export type FeatureFlagKey = keyof typeof featureFlags;
