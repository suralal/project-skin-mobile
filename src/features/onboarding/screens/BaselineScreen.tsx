import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { OnboardingStepHeader } from '@/features/onboarding/components/OnboardingStepHeader';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export function BaselineScreen() {
  return (
    <Screen scroll>
      <OnboardingStepHeader
        step={4}
        title="Baseline selfie (optional)"
        subtitle="A clear front photo improves your first Skin Health Score. You can skip for now and scan anytime from the Scan tab."
      />

      <Text variant="body" color={colors.textSecondary} style={styles.body}>
        Guided capture with lighting hints ships in the EP-03 slice. Next, we will save your profile and prepare
        your Digital Twin shell.
      </Text>

      <Button label="Continue" onPress={() => router.replace(routes.onboarding.generating)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { marginBottom: spacing['2xl'] },
});
