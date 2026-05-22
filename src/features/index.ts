/**
 * Feature modules — add a new folder under `features/<name>/` with:
 * - `screens/` (UI), optional `hooks/`, `api.ts`, `types.ts`
 * - `index.ts` exporting the feature’s public API
 * Then wire routes in `app/` and flip `featureFlags` when the slice is ready.
 */
export * as auth from '@/features/auth';
export * as onboarding from '@/features/onboarding';
export * as analysis from '@/features/analysis';
export * as dashboard from '@/features/dashboard';
export * as dermatology from '@/features/dermatology';
export * as home from '@/features/home';
export * as profile from '@/features/profile';
export * as scan from '@/features/scan';
export * as history from '@/features/history';
export * as ledger from '@/features/ledger';
export * as notifications from '@/features/notifications';
export * as twin from '@/features/twin';
export * as settings from '@/features/settings';
export * as subscriptions from '@/features/subscriptions';
