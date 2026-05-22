import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';
import { LocationScreen } from '@/features/onboarding/screens/LocationScreen';
import { useAuthStore } from '@/store/authStore';

export default function LocationRoute() {
  const token = useAuthStore((s) => s.accessToken);
  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }
  return <LocationScreen />;
}
