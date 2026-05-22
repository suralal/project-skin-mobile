import { StyleSheet, View } from 'react-native';

import { spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { useGoogleIdTokenSignIn } from '@/features/auth/hooks/useGoogleIdTokenSignIn';

type Props = {
  variant: 'login' | 'register';
  disabled?: boolean;
  onError: (message: string) => void;
};

export function GoogleSignInButton({ variant, disabled, onError }: Props) {
  const { busy, ready, onPress } = useGoogleIdTokenSignIn({ variant, onError });

  return (
    <View style={styles.wrap}>
      <Button
        label="Continue with Google"
        variant="secondary"
        onPress={onPress}
        disabled={disabled || busy || !ready}
        loading={busy}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.sm },
});
