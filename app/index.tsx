import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';

/**
 * Cold start routing: **auth first**, then profile onboarding when signed in.
 */
export default function Index() {
  const token = useAuthStore((s) => s.accessToken);
  const profileSetupSeen = useUserStore((s) => s.profileSetupSeen);

  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }

  if (!profileSetupSeen) {
    return <Redirect href={routes.onboarding.identity} />;
  }

  return <Redirect href={routes.app.tabs} />;
}
