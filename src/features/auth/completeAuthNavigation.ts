import { router } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import type { AuthResponse } from '@/api/auth';
import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';

function isDemoAuthResponse(data: AuthResponse) {
  return data.access_token === 'demo-access-token';
}

/** Persist session then route by onboarding state (login) or into onboarding (register). */
export async function navigateAfterAuth(variant: 'login' | 'register', data: AuthResponse): Promise<void> {
  const demo = isDemoAuthResponse(data);
  await useAuthStore.getState().setSession(
    { access_token: data.access_token, refresh_token: data.refresh_token, user: data.user },
    { demo },
  );

  if (variant === 'login') {
    await useUserStore.getState().hydrateUserPreferences(data.user.id);
    const seen = useUserStore.getState().profileSetupSeen;
    router.replace(seen ? routes.app.tabs : routes.onboarding.identity);
    return;
  }

  await useUserStore.getState().setProfileSetupSeen(data.user.id, false);
  router.replace(routes.onboarding.identity);
}
