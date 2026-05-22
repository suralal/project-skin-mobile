import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';

import { loginWithGoogleIdToken } from '@/api/auth';
import { getGoogleAndroidClientId, getGoogleIosClientId, getGoogleWebClientId } from '@/core/config/oauth';
import { navigateAfterAuth } from '@/features/auth/completeAuthNavigation';
import { mapAuthError } from '@/features/auth/utils/mapAuthError';

type Options = {
  variant: 'login' | 'register';
  onError: (message: string) => void;
};

export function useGoogleIdTokenSignIn({ variant, onError }: Options) {
  const [busy, setBusy] = useState(false);

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    webClientId: getGoogleWebClientId(),
    iosClientId: getGoogleIosClientId() || undefined,
    androidClientId: getGoogleAndroidClientId() || undefined,
  });

  useEffect(() => {
    if (!response) return;
    if (response.type === 'cancel' || response.type === 'dismiss') {
      return;
    }
    if (response.type === 'error') {
      const raw = response.error?.message ?? 'Google sign-in failed';
      const friendly = /timeout|timed out/i.test(raw)
        ? 'Google sign-in timed out. Try stable Wi‑Fi, disable VPN, or avoid Expo Tunnel (use npm run start:lan).'
        : raw;
      onError(friendly);
      return;
    }
    if (response.type !== 'success') return;

    const idToken = response.params.id_token;
    if (!idToken) {
      onError('Google did not return an ID token. Check OAuth client IDs in Google Cloud Console.');
      return;
    }

    let cancelled = false;
    void (async () => {
      setBusy(true);
      try {
        const data = await loginWithGoogleIdToken(String(idToken));
        if (!cancelled) await navigateAfterAuth(variant, data);
      } catch (e) {
        if (!cancelled) onError(mapAuthError(e));
      } finally {
        if (!cancelled) setBusy(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [response, variant, onError]);

  const onPress = () => {
    if (!request) {
      Alert.alert('Google sign-in', 'OAuth request is still loading. Try again in a moment.');
      return;
    }
    void promptAsync();
  };

  return {
    busy,
    ready: Boolean(request),
    onPress,
  };
}
