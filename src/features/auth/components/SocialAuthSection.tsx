import { useState } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';

import { loginDemoAccount } from '@/api/auth';
import { isDemoAuthAllowed } from '@/core/config/demoAuth';
import { isGoogleAuthConfigured } from '@/core/config/oauth';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { navigateAfterAuth } from '@/features/auth/completeAuthNavigation';
import { AppleSignInButton } from '@/features/auth/components/AppleSignInButton';
import { GoogleSignInButton } from '@/features/auth/components/GoogleSignInButton';
import { mapAuthError } from '@/features/auth/utils/mapAuthError';

type Props = {
  variant: 'login' | 'register';
  disabled?: boolean;
  /** Surface Google/Apple errors next to the form (parent banner). */
  onSocialError: (message: string | null) => void;
};

export function SocialAuthSection({ variant, disabled, onSocialError }: Props) {
  const [demoBusy, setDemoBusy] = useState(false);

  const onDemo = async () => {
    onSocialError(null);
    setDemoBusy(true);
    try {
      const data = await loginDemoAccount();
      await navigateAfterAuth(variant, data);
    } catch (e) {
      onSocialError(mapAuthError(e));
    } finally {
      setDemoBusy(false);
    }
  };

  const showGoogle = isGoogleAuthConfigured();
  const showDemo = isDemoAuthAllowed();
  const showApple = Platform.OS === 'ios';

  if (!showGoogle && !showDemo && !showApple) {
    return null;
  }

  return (
    <View style={styles.block}>
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text variant="caption" color={colors.textSecondary} style={styles.dividerText}>
          Or continue with
        </Text>
        <View style={styles.line} />
      </View>

      {showGoogle ? (
        <GoogleSignInButton
          variant={variant}
          disabled={disabled}
          onError={(m) => {
            onSocialError(m);
          }}
        />
      ) : (
        <Text variant="caption" color={colors.textSecondary} style={styles.hint}>
          Add{' '}
          <Text variant="caption" style={{ fontWeight: '700' }}>
            EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID
          </Text>{' '}
          (and optional iOS/Android client IDs) to enable Google sign-in. See Expo’s Google authentication guide.
        </Text>
      )}

      {showApple ? (
        <AppleSignInButton
          variant={variant}
          disabled={disabled}
          onError={(m) => {
            onSocialError(m);
          }}
        />
      ) : null}

      {showDemo ? (
        <Button
          label="Try without API (demo)"
          variant="ghost"
          onPress={() => void onDemo()}
          disabled={disabled || demoBusy}
          loading={demoBusy}
        />
      ) : null}

      {!showGoogle ? (
        <Button
          label="Why can’t I sign in?"
          variant="ghost"
          onPress={() =>
            Alert.alert(
              'Email & password',
              'Sign-in calls your backend at EXPO_PUBLIC_API_URL (default http://localhost:8000/api/v1). Start the API or use the demo button when enabled.',
            )
          }
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { marginTop: spacing.xl },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.base,
  },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { flexShrink: 0 },
  hint: { marginTop: spacing.sm },
});
