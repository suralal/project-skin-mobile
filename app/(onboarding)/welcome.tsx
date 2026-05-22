import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';

/** Marketing welcome removed from default flow — land on auth first. */
export const options = {
  headerShown: false,
};

export default function WelcomeRoute() {
  return <Redirect href={routes.auth.login} />;
}
