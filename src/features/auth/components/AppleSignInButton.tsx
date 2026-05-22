import { StyleSheet, View } from 'react-native';

import { spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { useAppleSignIn } from '@/features/auth/hooks/useAppleSignIn';

type Props = {
  variant: 'login' | 'register';
  disabled?: boolean;
  onError: (message: string) => void;
};

export function AppleSignInButton({ variant, disabled, onError }: Props) {
  const { busy, visible, onPress } = useAppleSignIn({ variant, onError });

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.wrap}>
      <Button
        label="Continue with Apple"
        variant="secondary"
        onPress={() => void onPress()}
        disabled={disabled || busy}
        loading={busy}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.sm },
});
