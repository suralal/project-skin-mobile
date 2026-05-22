import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { AGE_BANDS, PRIMARY_CONCERNS, SEX_OPTIONS, SKIN_TYPES } from '@/features/onboarding/constants';
import { OnboardingStepHeader } from '@/features/onboarding/components/OnboardingStepHeader';
import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { SelectionChip } from '@/components/ui/SelectionChip';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';

export function IdentityScreen() {
  const displayName = useOnboardingDraftStore((s) => s.displayName);
  const ageBand = useOnboardingDraftStore((s) => s.ageBand);
  const sex = useOnboardingDraftStore((s) => s.sex);
  const primaryConcern = useOnboardingDraftStore((s) => s.primaryConcern);
  const skinType = useOnboardingDraftStore((s) => s.skinType);
  const setDisplayName = useOnboardingDraftStore((s) => s.setDisplayName);
  const setAgeBand = useOnboardingDraftStore((s) => s.setAgeBand);
  const setSex = useOnboardingDraftStore((s) => s.setSex);
  const setPrimaryConcern = useOnboardingDraftStore((s) => s.setPrimaryConcern);
  const setSkinType = useOnboardingDraftStore((s) => s.setSkinType);

  const canContinue = Boolean(ageBand && sex && primaryConcern);

  return (
    <Screen scroll>
      <OnboardingStepHeader
        step={1}
        title="A few basics"
        subtitle="Three quick choices personalize your routine cards and Twin baseline."
      />

      <TextField label="Name (optional)" value={displayName} onChangeText={setDisplayName} autoComplete="name" />

      <Text variant="caption" color={colors.textSecondary} style={styles.section}>
        Age band
      </Text>
      <View style={styles.row}>
        {AGE_BANDS.map((b) => (
          <SelectionChip key={b.id} label={b.label} selected={ageBand === b.id} onPress={() => setAgeBand(b.id)} />
        ))}
      </View>

      <Text variant="caption" color={colors.textSecondary} style={styles.section}>
        Sex
      </Text>
      <View style={styles.row}>
        {SEX_OPTIONS.map((s) => (
          <SelectionChip key={s.id} label={s.label} selected={sex === s.id} onPress={() => setSex(s.id)} />
        ))}
      </View>

      <Text variant="caption" color={colors.textSecondary} style={styles.section}>
        Primary concern
      </Text>
      <View style={styles.wrap}>
        {PRIMARY_CONCERNS.map((c) => (
          <SelectionChip key={c} label={c} selected={primaryConcern === c} onPress={() => setPrimaryConcern(c)} />
        ))}
      </View>

      <Text variant="caption" color={colors.textSecondary} style={styles.section}>
        Skin type (helps product wording)
      </Text>
      <View style={styles.wrap}>
        {SKIN_TYPES.map((t) => (
          <SelectionChip key={t} label={t} selected={skinType === t} onPress={() => setSkinType(t)} />
        ))}
      </View>

      <View style={styles.cta}>
        <Button
          label="Continue"
          disabled={!canContinue}
          onPress={() => router.push(routes.onboarding.allergies)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: spacing.sm, marginTop: spacing.base },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  cta: { marginTop: spacing.base },
});
