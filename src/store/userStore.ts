import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

function profileKey(userId: string) {
  return `skin_profile_done_${userId}`;
}

export type SkinProfile = {
  displayName?: string;
  ageRange?: string;
  skinType?: string;
  /** EP-02 identity — stored as label until API adds explicit columns. */
  sex?: string;
  primaryConcern?: string;
  allergiesNote?: string;
};

type UserState = {
  profile: SkinProfile | null;
  profileSetupSeen: boolean;
  userHydrated: boolean;
  setProfile: (p: SkinProfile | null) => void;
  /** Persisted per authenticated user id. */
  setProfileSetupSeen: (userId: string, seen: boolean) => Promise<void>;
  hydrateUserPreferences: (userId: string | null) => Promise<void>;
};

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  profileSetupSeen: true,
  userHydrated: false,

  setProfile: (profile) => set({ profile }),

  setProfileSetupSeen: async (userId, seen) => {
    if (seen) {
      await SecureStore.setItemAsync(profileKey(userId), '1');
    } else {
      await SecureStore.deleteItemAsync(profileKey(userId));
    }
    set({ profileSetupSeen: seen });
  },

  hydrateUserPreferences: async (userId) => {
    if (!userId) {
      set({ profileSetupSeen: true, userHydrated: true });
      return;
    }
    const flag = await SecureStore.getItemAsync(profileKey(userId));
    set({ profileSetupSeen: flag === '1', userHydrated: true });
  },
}));
