/** EP-02 Smart Onboarding — allergen chips (extend with catalog API later). */
export const COMMON_ALLERGENS = [
  'Fragrance',
  'Sulfates',
  'Parabens',
  'Retinoids',
  'Essential oils',
  'Nickel',
  'Lanolin',
] as const;

export const AGE_BANDS = [
  { id: '18_24', label: '18–24' },
  { id: '25_34', label: '25–34' },
  { id: '35_44', label: '35–44' },
  { id: '45_plus', label: '45+' },
] as const;

export type AgeBand = (typeof AGE_BANDS)[number]['id'];

export const SEX_OPTIONS = [
  { id: 'woman', label: 'Woman' },
  { id: 'man', label: 'Man' },
  { id: 'non_binary', label: 'Non-binary' },
  { id: 'prefer_not_to_say', label: 'Prefer not to say' },
] as const;

export type SexOption = (typeof SEX_OPTIONS)[number]['id'];

export const PRIMARY_CONCERNS = [
  'Acne',
  'Dryness',
  'Oiliness',
  'Pigmentation',
  'Sensitivity',
  'Aging',
  'Texture',
] as const;

export const SKIN_TYPES = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'] as const;

/** Steps after registration (shown in header). */
export const ONBOARDING_AUTH_STEPS = 5;
