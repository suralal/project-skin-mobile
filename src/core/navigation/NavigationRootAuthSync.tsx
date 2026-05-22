import { useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';

import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';

/**
 * Keeps the visible route aligned with auth + profile flags so cold starts,
 * deep links, or restored navigation never open the main shell without login.
 */
export function NavigationRootAuthSync() {
  const router = useRouter();
  const segments = useSegments();
  const navReady = useRootNavigationState()?.key != null;

  const authHydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.accessToken);
  const userHydrated = useUserStore((s) => s.userHydrated);
  const profileSetupSeen = useUserStore((s) => s.profileSetupSeen);

  useEffect(() => {
    if (!navReady || !authHydrated || !userHydrated) return;

    const group = segments[0];

    if (!token) {
      if (group === '(app)' || group === '(onboarding)') {
        router.replace('/(auth)/login');
      }
      return;
    }

    if (!profileSetupSeen) {
      if (group === '(app)' || group === '(auth)') {
        router.replace('/(onboarding)/identity');
      }
      return;
    }

    if (group === '(auth)' || group === '(onboarding)') {
      router.replace('/(app)');
    }
  }, [navReady, authHydrated, userHydrated, segments, token, profileSetupSeen, router]);

  return null;
}
