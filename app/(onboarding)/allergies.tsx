import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { AllergiesScreen } from '@/features/onboarding/screens/AllergiesScreen';
import { useAuthStore } from '@/store/authStore';

export default function AllergiesRoute() {
  const token = useAuthStore((s) => s.accessToken);
  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }
  return <AllergiesScreen />;
}
