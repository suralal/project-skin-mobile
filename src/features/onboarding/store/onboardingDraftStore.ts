import { create } from 'zustand';

import type { AgeBand, SexOption } from '@/features/onboarding/constants';

type OnboardingDraft = {
  displayName: string;
  ageBand?: AgeBand;
  sex?: SexOption;
  primaryConcern?: string;
  skinType?: string;
  allergies: string[];
  customAllergy: string;
  locationAllowed?: boolean;
  setDisplayName: (v: string) => void;
  setAgeBand: (v: AgeBand | undefined) => void;
  setSex: (v: SexOption | undefined) => void;
  setPrimaryConcern: (v: string | undefined) => void;
  setSkinType: (v: string | undefined) => void;
  toggleAllergen: (label: string) => void;
  setCustomAllergy: (v: string) => void;
  clearAllergies: () => void;
  setLocationAllowed: (v: boolean | undefined) => void;
  reset: () => void;
};

const initial = {
  displayName: '',
  ageBand: undefined as AgeBand | undefined,
  sex: undefined as SexOption | undefined,
  primaryConcern: undefined as string | undefined,
  skinType: undefined as string | undefined,
  allergies: [] as string[],
  customAllergy: '',
  locationAllowed: undefined as boolean | undefined,
};

export const useOnboardingDraftStore = create<OnboardingDraft>((set) => ({
  ...initial,

  setDisplayName: (displayName) => set({ displayName }),
  setAgeBand: (ageBand) => set({ ageBand }),
  setSex: (sex) => set({ sex }),
  setPrimaryConcern: (primaryConcern) => set({ primaryConcern }),
  setSkinType: (skinType) => set({ skinType }),
  setCustomAllergy: (customAllergy) => set({ customAllergy }),

  toggleAllergen: (label) =>
    set((s) => ({
      allergies: s.allergies.includes(label)
        ? s.allergies.filter((a) => a !== label)
        : [...s.allergies, label],
    })),

  clearAllergies: () => set({ allergies: [], customAllergy: '' }),

  setLocationAllowed: (locationAllowed) => set({ locationAllowed }),

  reset: () => set(initial),
}));
