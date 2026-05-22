import { router } from 'expo-router';

import { getDemoAuthResponse } from '@/api/auth';
import { routes } from '@/core/navigation/routes';
import { useAuthStore } from '@/store/authStore';
import type { SkinProfile } from '@/store/userStore';
import { useUserStore } from '@/store/userStore';

/**
 * When true (and `__DEV__`), cold start with no session auto-seeds demo auth + sample profile.
 * Set to `false` to exercise real login in development.
 */
export const BYPASS_LOGIN_IN_DEV = true;

export function shouldBypassLoginInDev(): boolean {
  return __DEV__ && BYPASS_LOGIN_IN_DEV;
}

/** Matches onboarding labels so UI stays consistent if this profile is shown. */
export const DEV_SAMPLE_PROFILE: SkinProfile = {
  displayName: 'Alex (sample)',
  ageRange: '25–34',
  skinType: 'Combination',
  sex: 'Prefer not to say',
  primaryConcern: 'Acne',
  allergiesNote: 'None noted (dev sample)',
};

/**
 * Seeds offline demo session + profile when bypass is on. Idempotent for persisted demo sessions
 * (re-applies in-memory profile after restart).
 */
export async function applyDevLoginBypassIfNeeded(): Promise<void> {
  if (!shouldBypassLoginInDev()) return;

  if (!useAuthStore.getState().accessToken) {
    const data = getDemoAuthResponse();
    await useAuthStore.getState().setSession(
      { access_token: data.access_token, refresh_token: data.refresh_token, user: data.user },
      { demo: true },
    );
    await useUserStore.getState().setProfileSetupSeen(data.user.id, true);
  }

  if (useAuthStore.getState().isDemoMode) {
    useUserStore.getState().setProfile(DEV_SAMPLE_PROFILE);
  }
}

/** Offline demo session + sample profile, then main tabs (skips API and onboarding). */
export async function signInWithDemoSessionToDashboard(): Promise<void> {
  const data = getDemoAuthResponse();
  await useAuthStore.getState().setSession(
    { access_token: data.access_token, refresh_token: data.refresh_token, user: data.user },
    { demo: true },
  );
  useUserStore.getState().setProfile(DEV_SAMPLE_PROFILE);
  await useUserStore.getState().setProfileSetupSeen(data.user.id, true);
  await useUserStore.getState().hydrateUserPreferences(data.user.id);
  router.replace(routes.app.tabs);
}
