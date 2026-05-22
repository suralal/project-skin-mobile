import { StyleSheet, View } from 'react-native';

import { ONBOARDING_AUTH_STEPS } from '@/features/onboarding/constants';
import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  step: number;
  title: string;
  subtitle?: string;
};

export function OnboardingStepHeader({ step, title, subtitle }: Props) {
  return (
    <View style={styles.wrap}>
      <Text variant="caption" color={colors.textSecondary}>
        Step {step} of {ONBOARDING_AUTH_STEPS}
      </Text>
      <Text variant="h1" style={styles.title}>
        {title}
      </Text>
      {subtitle ? (
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.xl },
  title: { marginTop: spacing.sm, color: colors.text },
  subtitle: { marginTop: spacing.sm },
});
