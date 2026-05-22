import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { IdentityScreen } from '@/features/onboarding/screens/IdentityScreen';
import { useAuthStore } from '@/store/authStore';

export default function IdentityRoute() {
  const token = useAuthStore((s) => s.accessToken);
  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }
  return <IdentityScreen />;
}
