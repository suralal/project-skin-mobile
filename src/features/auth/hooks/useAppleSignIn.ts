import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';

import { loginWithAppleIdentityToken } from '@/api/auth';
import { navigateAfterAuth } from '@/features/auth/completeAuthNavigation';
import { mapAuthError } from '@/features/auth/utils/mapAuthError';

type Options = {
  variant: 'login' | 'register';
  onError: (message: string) => void;
};

export function useAppleSignIn({ variant, onError }: Options) {
  const [busy, setBusy] = useState(false);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    void AppleAuthentication.isAvailableAsync().then(setAvailable);
  }, []);

  const visible = Platform.OS === 'ios' && available;

  const onPress = async () => {
    setBusy(true);
    try {
      const cred = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      const token = cred.identityToken;
      if (!token) {
        onError('Apple did not return an identity token.');
        return;
      }
      const data = await loginWithAppleIdentityToken(token, {
        email: cred.email ?? null,
        givenName: cred.fullName?.givenName ?? null,
        familyName: cred.fullName?.familyName ?? null,
      });
      await navigateAfterAuth(variant, data);
    } catch (e: unknown) {
      const code = (e as { code?: string })?.code;
      if (code === 'ERR_REQUEST_CANCELED') return;
      onError(mapAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  return { busy, visible, onPress };
}
