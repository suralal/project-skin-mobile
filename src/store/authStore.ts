import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';

const ACCESS_KEY = 'skin_access_token';
const REFRESH_KEY = 'skin_refresh_token';
const USER_KEY = 'skin_user_json';
const DEMO_MODE_KEY = 'skin_demo_mode';

export type AuthUser = {
  id: string;
  email: string;
};

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  /** Demo tokens skip refresh / logout-on-401 so the shell works without a backend. */
  isDemoMode: boolean;
  hydrated: boolean;
  setSession: (
    payload: {
      access_token: string;
      refresh_token: string;
      user: AuthUser;
    },
    options?: { demo?: boolean },
  ) => Promise<void>;
  setTokens: (access: string | null, refresh: string | null) => Promise<void>;
  clearSession: () => Promise<void>;
  hydrate: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isDemoMode: false,
  hydrated: false,

  setSession: async ({ access_token, refresh_token, user }, options) => {
    const demo = Boolean(options?.demo);
    await SecureStore.setItemAsync(ACCESS_KEY, access_token);
    await SecureStore.setItemAsync(REFRESH_KEY, refresh_token);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
    if (demo) {
      await SecureStore.setItemAsync(DEMO_MODE_KEY, '1');
    } else {
      await SecureStore.deleteItemAsync(DEMO_MODE_KEY).catch(() => undefined);
    }
    set({ accessToken: access_token, refreshToken: refresh_token, user, isDemoMode: demo });
  },

  setTokens: async (access, refresh) => {
    if (access) await SecureStore.setItemAsync(ACCESS_KEY, access);
    else await SecureStore.deleteItemAsync(ACCESS_KEY);
    if (refresh) await SecureStore.setItemAsync(REFRESH_KEY, refresh);
    else await SecureStore.deleteItemAsync(REFRESH_KEY);
    if (access || refresh) {
      await SecureStore.deleteItemAsync(DEMO_MODE_KEY).catch(() => undefined);
    }
    set({ accessToken: access, refreshToken: refresh, isDemoMode: false });
  },

  clearSession: async () => {
    await SecureStore.deleteItemAsync(ACCESS_KEY).catch(() => undefined);
    await SecureStore.deleteItemAsync(REFRESH_KEY).catch(() => undefined);
    await SecureStore.deleteItemAsync(USER_KEY).catch(() => undefined);
    await SecureStore.deleteItemAsync(DEMO_MODE_KEY).catch(() => undefined);
    useOnboardingDraftStore.getState().reset();
    set({ accessToken: null, refreshToken: null, user: null, isDemoMode: false });
  },

  hydrate: async () => {
    const [access, refresh, userRaw] = await Promise.all([
      SecureStore.getItemAsync(ACCESS_KEY),
      SecureStore.getItemAsync(REFRESH_KEY),
      SecureStore.getItemAsync(USER_KEY),
    ]);
    let user: AuthUser | null = null;
    if (userRaw) {
      try {
        user = JSON.parse(userRaw) as AuthUser;
      } catch {
        user = null;
      }
    }
    const demoRaw = await SecureStore.getItemAsync(DEMO_MODE_KEY);
    set({ accessToken: access, refreshToken: refresh, user, isDemoMode: demoRaw === '1', hydrated: true });
  },
}));
