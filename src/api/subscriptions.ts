import { apiClient } from '@/core/api/client';

export type SubscriptionDto = {
  tier: 'free' | 'pro';
  expires_at: string | null;
};

/**
 * EP-13 — GET current entitlements. Wire when billing backend exists.
 * Returns `null` when unauthenticated, offline, or route missing.
 */
export async function fetchSubscription(): Promise<SubscriptionDto | null> {
  try {
    const { data } = await apiClient.get<SubscriptionDto>('/me/subscription');
    if (data?.tier !== 'pro' && data?.tier !== 'free') return null;
    return {
      tier: data.tier,
      expires_at: data.expires_at ?? null,
    };
  } catch {
    return null;
  }
}
