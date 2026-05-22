import type { Href } from 'expo-router';

/**
 * Single source of truth for in-app paths.
 * Add new areas here first, then add matching files under `app/`.
 */
export const routes = {
  root: '/' as Href,

  auth: {
    login: '/(auth)/login' as Href,
    register: '/(auth)/register' as Href,
  },

  /** Legacy deep link — keep route file as redirect. */
  profileSetup: '/profile-setup' as Href,

  onboarding: {
    welcome: '/(onboarding)/welcome' as Href,
    identity: '/(onboarding)/identity' as Href,
    allergies: '/(onboarding)/allergies' as Href,
    location: '/(onboarding)/location' as Href,
    baseline: '/(onboarding)/baseline' as Href,
    generating: '/(onboarding)/generating' as Href,
  },

  /** Signed-in shell (tabs + nested stacks later, e.g. modals). */
  app: {
    tabs: '/(app)' as Href,
    home: '/(app)' as Href,
    upload: '/(app)/upload' as Href,
    history: '/(app)/history' as Href,
    twin: '/(app)/twin' as Href,
    settings: '/(app)/settings' as Href,
    ledger: '/(app)/ledger' as Href,
    ledgerScan: '/(app)/ledger/scan' as Href,
    ledgerAddManual: '/(app)/ledger/add-manual' as Href,
    ledgerProduct: (id: string) => `/(app)/ledger/product/${id}` as Href,
    report: (sessionId: string) => `/(app)/report/${sessionId}` as Href,
    dermatology: '/(app)/dermatology' as Href,
  },
} as const;
