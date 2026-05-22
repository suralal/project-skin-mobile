import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

const WELCOME_KEY = 'skin_marketing_welcome_seen';

type AppPrefsState = {
  marketingWelcomeSeen: boolean;
  hydrated: boolean;
  hydrateAppPrefs: () => Promise<void>;
  setMarketingWelcomeSeen: () => Promise<void>;
};

export const useAppPrefsStore = create<AppPrefsState>((set) => ({
  marketingWelcomeSeen: false,
  hydrated: false,

  hydrateAppPrefs: async () => {
    const v = await SecureStore.getItemAsync(WELCOME_KEY);
    set({ marketingWelcomeSeen: v === '1', hydrated: true });
  },

  setMarketingWelcomeSeen: async () => {
    await SecureStore.setItemAsync(WELCOME_KEY, '1');
    set({ marketingWelcomeSeen: true });
  },
}));
