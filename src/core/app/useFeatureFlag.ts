import { type FeatureFlagKey, featureFlags } from '@/core/app/featureFlags';

/** Use in screens to branch on OmniSkin slices; swap internals for remote config later. */
export function useFeatureFlag(key: FeatureFlagKey): boolean {
  return featureFlags[key];
}
