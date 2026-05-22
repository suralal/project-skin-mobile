import { router } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { updateProfile } from '@/api/users';
import { ApiError } from '@/core/api/types';
import { routes } from '@/core/navigation/routes';
import { OnboardingStepHeader } from '@/features/onboarding/components/OnboardingStepHeader';
import { draftToProfilePayload } from '@/features/onboarding/logic/draftToProfilePayload';
import { useOnboardingDraftStore } from '@/features/onboarding/store/onboardingDraftStore';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';

const STEPS = ['Saving your profile', 'Preparing your Twin', 'Syncing preferences'];

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

function profileFromDraft() {
  const payload = draftToProfilePayload();
  return {
    displayName: payload.displayName,
    ageRange: payload.ageRange,
    skinType: payload.skinType,
    sex: payload.sex,
    primaryConcern: payload.primaryConcern,
    allergiesNote: payload.allergiesNote,
  };
}

async function finishOnboardingLocal(userId: string, runId: number, runIdRef: MutableRefObject<number>) {
  const local = profileFromDraft();
  useUserStore.getState().setProfile(local);

  await delay(500);
  if (runId !== runIdRef.current) return;

  await delay(500);
  if (runId !== runIdRef.current) return;

  await useUserStore.getState().setProfileSetupSeen(userId, true);
  useOnboardingDraftStore.getState().reset();
  router.replace(routes.app.tabs);
}

export function GeneratingScreen() {
  const [phase, setPhase] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const runIdRef = useRef(0);

  const execute = useCallback(async (runId: number) => {
    const userId = useAuthStore.getState().user?.id;
    if (!userId) {
      setError('Session expired. Please sign in again.');
      setBusy(false);
      return;
    }

    setError(null);
    setBusy(true);
    setPhase(0);

    const demo = useAuthStore.getState().isDemoMode;

    try {
      if (demo) {
        setPhase(0);
        await delay(400);
        if (runId !== runIdRef.current) return;
        setPhase(1);
        await delay(400);
        if (runId !== runIdRef.current) return;
        setPhase(2);
        await delay(400);
        if (runId !== runIdRef.current) return;
        await finishOnboardingLocal(userId, runId, runIdRef);
        return;
      }

      const payload = draftToProfilePayload();
      const profile = await updateProfile(payload);
      if (runId !== runIdRef.current) return;

      useUserStore.getState().setProfile({
        displayName: profile.displayName,
        ageRange: profile.ageRange,
        skinType: profile.skinType,
        sex: profile.sex,
        primaryConcern: profile.primaryConcern,
        allergiesNote: profile.allergiesNote,
      });

      setPhase(1);
      await delay(900);
      if (runId !== runIdRef.current) return;

      setPhase(2);
      await delay(900);
      if (runId !== runIdRef.current) return;

      await useUserStore.getState().setProfileSetupSeen(userId, true);
      useOnboardingDraftStore.getState().reset();
      router.replace(routes.app.tabs);
    } catch (e) {
      if (runId !== runIdRef.current) return;
      const msg =
        e instanceof ApiError
          ? e.message
          : e instanceof Error
            ? e.message
            : 'Could not save. Check your connection and try again.';
      setError(
        msg.toLowerCase().includes('timeout') || msg.toLowerCase().includes('network')
          ? `${msg} If the API is not running, sign out below or start your backend.`
          : msg,
      );
    } finally {
      if (runId === runIdRef.current) {
        setBusy(false);
      }
    }
  }, []);

  useEffect(() => {
    const runId = ++runIdRef.current;
    void execute(runId);
    return () => {
      runIdRef.current += 1;
    };
  }, [execute]);

  const retry = () => {
    const runId = ++runIdRef.current;
    void execute(runId);
  };

  const signOutToLogin = async () => {
    await useAuthStore.getState().clearSession();
    router.replace('/(auth)/login');
  };

  const showSpinner = busy || !error;

  return (
    <Screen scroll>
      <OnboardingStepHeader
        step={5}
        title="Setting things up"
        subtitle="This usually takes just a few seconds."
      />

      <View style={styles.center}>
        {showSpinner ? <ActivityIndicator size="large" color={colors.accent} /> : null}
        <Text variant="body" color={colors.textSecondary} style={styles.step}>
          {error ? '' : `${STEPS[Math.min(phase, STEPS.length - 1)]}…`}
        </Text>
      </View>

      {error ? (
        <View style={styles.errorBlock}>
          <Text variant="caption" color={colors.danger} style={styles.err}>
            {error}
          </Text>
          {!error.toLowerCase().includes('session expired') ? (
            <Button label="Try again" onPress={retry} disabled={busy} loading={busy} />
          ) : null}
          <Button label="Sign out & return to login" variant="secondary" onPress={() => void signOutToLogin()} />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    paddingVertical: spacing['2xl'],
    gap: spacing.base,
    minHeight: 120,
  },
  step: { textAlign: 'center' },
  errorBlock: { gap: spacing.sm, marginTop: spacing.sm },
  err: {
    marginBottom: spacing.sm,
    textAlign: 'center',
    fontWeight: '600',
  },
});
