import { AGE_BANDS, SEX_OPTIONS } from '@/features/onboarding/constants';
import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';
import type { SkinProfile } from '@/store/userStore';

export function draftToProfilePayload(): Partial<SkinProfile> {
  const d = useOnboardingDraftStore.getState();

  const ageRange = d.ageBand ? AGE_BANDS.find((b) => b.id === d.ageBand)?.label : undefined;
  const sexLabel = d.sex ? SEX_OPTIONS.find((s) => s.id === d.sex)?.label : undefined;

  const allergyList = [...d.allergies];
  if (d.customAllergy.trim()) {
    allergyList.push(d.customAllergy.trim());
  }

  return {
    displayName: d.displayName.trim() || undefined,
    ageRange,
    skinType: d.skinType,
    sex: sexLabel ?? d.sex,
    primaryConcern: d.primaryConcern,
    allergiesNote: allergyList.length ? allergyList.join(', ') : undefined,
  };
}
