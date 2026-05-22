import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { OnboardingStepHeader } from '@/features/onboarding/components/OnboardingStepHeader';
import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export function LocationScreen() {
  const setLocationAllowed = useOnboardingDraftStore((s) => s.setLocationAllowed);
  const [busy, setBusy] = useState(false);

  const allow = async () => {
    setBusy(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationAllowed(status === Location.PermissionStatus.GRANTED);
    } finally {
      setBusy(false);
    }
    router.push(routes.onboarding.baseline);
  };

  const notNow = () => {
    setLocationAllowed(false);
    router.push(routes.onboarding.baseline);
  };

  return (
    <Screen scroll>
      <OnboardingStepHeader
        step={3}
        title="Environment-aware tips"
        subtitle="Approximate location lets us pull weather, UV, AQI, and pollen for your area. We do not sell your data or track you for ads."
      />

      <Text variant="body" color={colors.textSecondary} style={styles.block}>
        You can change this anytime in Settings. If you skip, we still work — tips are just less specific until
        you opt in.
      </Text>

      <View style={styles.actions}>
        <Button label="Allow location" onPress={() => void allow()} loading={busy} />
        <Button label="Not now" variant="secondary" onPress={notNow} disabled={busy} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  block: { marginBottom: spacing.xl },
  actions: { gap: spacing.sm },
});
