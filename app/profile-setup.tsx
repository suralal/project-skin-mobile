import { Redirect } from 'expo-router';

import { routes } from '@/core/navigation/routes';

/** @deprecated EP-02 — use `routes.onboarding.identity`. Kept for old deep links. */
export default function LegacyProfileSetupRedirect() {
  return <Redirect href={routes.onboarding.identity} />;
}
