import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { BaselineScreen } from '@/features/onboarding/screens/BaselineScreen';
import { useAuthStore } from '@/store/authStore';

export default function BaselineRoute() {
  const token = useAuthStore((s) => s.accessToken);
  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }
  return <BaselineScreen />;
}
