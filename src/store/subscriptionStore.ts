import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { fetchSubscription } from '@/api/subscriptions';

const storage = createJSONStorage(() => AsyncStorage);

function isProActive(tier: 'free' | 'pro', expiresAt: string | null): boolean {
  if (tier !== 'pro') return false;
  if (!expiresAt) return true;
  return new Date(expiresAt) > new Date();
}

type SubscriptionState = {
  tier: 'free' | 'pro';
  expiresAt: string | null;
  lastSyncedAt: string | null;
  /** Apply server payload (or local preview). */
  applySubscription: (payload: { tier: 'free' | 'pro'; expiresAt: string | null }) => void;
  /** Pull from `GET /me/subscription` when available. */
  syncFromServer: () => Promise<void>;
  /** Dev / QA: grant Pro for 1 year. No-op in production builds. */
  activateDevProPreview: () => void;
  /** Reset to free (local). */
  clearToFree: () => void;
};

export const useSubscriptionStore = create<SubscriptionState>()(
  persist(
    (set) => ({
      tier: 'free',
      expiresAt: null,
      lastSyncedAt: null,

      applySubscription: (payload) =>
        set({
          tier: payload.tier,
          expiresAt: payload.expiresAt,
          lastSyncedAt: new Date().toISOString(),
        }),

      syncFromServer: async () => {
        const remote = await fetchSubscription();
        if (!remote) return;
        set({
          tier: remote.tier,
          expiresAt: remote.expires_at,
          lastSyncedAt: new Date().toISOString(),
        });
      },

      activateDevProPreview: () => {
        if (!__DEV__) return;
        const until = new Date();
        until.setFullYear(until.getFullYear() + 1);
        set({
          tier: 'pro',
          expiresAt: until.toISOString(),
          lastSyncedAt: new Date().toISOString(),
        });
      },

      clearToFree: () =>
        set({
          tier: 'free',
          expiresAt: null,
          lastSyncedAt: new Date().toISOString(),
        }),
    }),
    {
      name: 'skin-subscription-v1',
      storage,
      partialize: (s) => ({
        tier: s.tier,
        expiresAt: s.expiresAt,
        lastSyncedAt: s.lastSyncedAt,
      }),
    },
  ),
);

export function useIsPro(): boolean {
  return useSubscriptionStore((s) => isProActive(s.tier, s.expiresAt));
}
