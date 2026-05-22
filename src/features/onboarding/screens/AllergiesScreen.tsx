import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { COMMON_ALLERGENS } from '@/features/onboarding/constants';
import { OnboardingStepHeader } from '@/features/onboarding/components/OnboardingStepHeader';
import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { SelectionChip } from '@/components/ui/SelectionChip';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';

export function AllergiesScreen() {
  const allergies = useOnboardingDraftStore((s) => s.allergies);
  const customAllergy = useOnboardingDraftStore((s) => s.customAllergy);
  const toggleAllergen = useOnboardingDraftStore((s) => s.toggleAllergen);
  const setCustomAllergy = useOnboardingDraftStore((s) => s.setCustomAllergy);
  const clearAllergies = useOnboardingDraftStore((s) => s.clearAllergies);
  const [noneConfirm, setNoneConfirm] = useState(false);

  const continueNext = () => {
    router.push(routes.onboarding.location);
  };

  const onNone = () => {
    if (allergies.length > 0 || customAllergy.trim()) {
      Alert.alert('Clear selections?', 'You selected ingredients. Continue without clearing?', [
        { text: 'Go back', style: 'cancel' },
        {
          text: 'Clear and continue',
          style: 'destructive',
          onPress: () => {
            clearAllergies();
            continueNext();
          },
        },
      ]);
      return;
    }
    if (!noneConfirm) {
      setNoneConfirm(true);
      return;
    }
    continueNext();
  };

  return (
    <Screen scroll>
      <OnboardingStepHeader
        step={2}
        title="Allergies & sensitivities"
        subtitle="We use this to filter unsafe suggestions. You can edit later in Settings."
      />

      <View style={styles.wrap}>
        {COMMON_ALLERGENS.map((a) => (
          <SelectionChip
            key={a}
            label={a}
            selected={allergies.includes(a)}
            onPress={() => toggleAllergen(a)}
          />
        ))}
      </View>

      <TextField
        label="Other (optional)"
        placeholder="e.g. Benzoyl peroxide"
        value={customAllergy}
        onChangeText={setCustomAllergy}
      />

      {noneConfirm ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.hint}>
          Tap again to confirm you have no known allergies.
        </Text>
      ) : null}

      <View style={styles.actions}>
        <Button label="Continue" onPress={continueNext} />
        <Button
          label={noneConfirm ? 'No known allergies — continue' : 'No known allergies'}
          variant="ghost"
          onPress={onNone}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.base },
  hint: { marginBottom: spacing.sm },
  actions: { gap: spacing.sm, marginTop: spacing.base },
});
