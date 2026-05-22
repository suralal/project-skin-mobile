import { Alert, Platform, StyleSheet, View } from 'react-native';

import { isGoogleAuthConfigured } from '@/core/config/oauth';
import { spacing } from '@/core/theme/tokens';
import { SocialButton } from '@/features/auth/components/SocialButton';
import { useAppleSignIn } from '@/features/auth/hooks/useAppleSignIn';
import { useGoogleIdTokenSignIn } from '@/features/auth/hooks/useGoogleIdTokenSignIn';

type Props = {
  variant: 'login' | 'register';
  disabled?: boolean;
  onError: (message: string | null) => void;
};

function PastelGoogleSocialInner({ variant, disabled, onError }: Props) {
  const { busy, ready, onPress } = useGoogleIdTokenSignIn({ variant, onError });
  return (
    <SocialButton
      brand="google"
      onPress={onPress}
      disabled={Boolean(disabled || busy || !ready)}
    />
  );
}

function PastelGoogleSocial(props: Props) {
  if (!isGoogleAuthConfigured()) {
    return (
      <SocialButton
        brand="google"
        disabled={props.disabled}
        onPress={() =>
          Alert.alert(
            'Google sign-in',
            'Add EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID (and optional native client IDs) to enable Google.',
          )
        }
      />
    );
  }
  return <PastelGoogleSocialInner {...props} />;
}

function PastelAppleSocialInner({ variant, disabled, onError }: Props) {
  const { busy, visible, onPress } = useAppleSignIn({ variant, onError });

  if (!visible) {
    return (
      <SocialButton
        brand="apple"
        disabled={Boolean(disabled)}
        onPress={() =>
          Alert.alert(
            'Sign in with Apple',
            Platform.OS === 'ios'
              ? 'Apple Sign In is not available on this device.'
              : 'Sign in with Apple is available on the iOS app.',
          )
        }
      />
    );
  }

  return (
    <SocialButton
      brand="apple"
      onPress={() => void onPress()}
      disabled={Boolean(disabled || busy)}
    />
  );
}

function PastelFacebookSocial({ disabled }: Pick<Props, 'disabled'>) {
  return (
    <SocialButton
      brand="facebook"
      disabled={Boolean(disabled)}
      onPress={() =>
        Alert.alert('Facebook', 'Facebook sign-in is not configured for this build yet.')
      }
    />
  );
}

export function PastelAuthSocialRow(props: Props) {
  return (
    <View style={styles.row}>
      <PastelGoogleSocial {...props} />
      <PastelAppleSocialInner {...props} />
      <PastelFacebookSocial disabled={props.disabled} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
});
