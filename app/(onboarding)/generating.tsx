import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { GeneratingScreen } from '@/features/onboarding/screens/GeneratingScreen';
import { useAuthStore } from '@/store/authStore';

export default function GeneratingRoute() {
  const token = useAuthStore((s) => s.accessToken);
  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }
  return <GeneratingScreen />;
}
