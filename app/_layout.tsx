/**
 * Root layout: providers, fonts, splash, and the root Stack.
 * — Add sibling stacks (e.g. full-screen modals, onboarding) as new `app/` groups.
 * — Primary product areas live under `app/(app)/` and `src/features/*`.
 */
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useFonts } from 'expo-font';
import { Stack, router, type Href } from 'expo-router';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import 'react-native-reanimated';

import { Text } from '@/components/ui/Text';
import { applyDevLoginBypassIfNeeded } from '@/core/dev/devLoginBypass';
import { AppProviders } from '@/core/providers/AppProviders';
import { NavigationRootAuthSync } from '@/core/navigation/NavigationRootAuthSync';
import { colors, spacing, THEME_ID } from '@/core/theme/tokens';
import { useAppPrefsStore } from '@/store/appPrefsStore';
import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';

export { ErrorBoundary } from 'expo-router';

/** Anchor root stack at `app/index` so deep links / reloads can resolve back to the auth gate. */
export const unstable_settings = {
  initialRouteName: 'index',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.background);
  }, []);
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateUser = useUserStore((s) => s.hydrateUserPreferences);
  const hydrateAppPrefs = useAppPrefsStore((s) => s.hydrateAppPrefs);

  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  const authHydrated = useAuthStore((s) => s.hydrated);
  const userHydrated = useUserStore((s) => s.userHydrated);
  const appPrefsHydrated = useAppPrefsStore((s) => s.hydrated);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    void (async () => {
      await hydrateAuth();
      await applyDevLoginBypassIfNeeded();
      const userId = useAuthStore.getState().user?.id ?? null;
      await hydrateUser(userId);
      await hydrateAppPrefs();
    })();
  }, [hydrateAppPrefs, hydrateAuth, hydrateUser]);

  useEffect(() => {
    if (loaded && authHydrated && userHydrated && appPrefsHydrated) {
      void SplashScreen.hideAsync();
    }
  }, [loaded, authHydrated, userHydrated, appPrefsHydrated]);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const pushHref = (response: Notifications.NotificationResponse | null | undefined) => {
      const raw = response?.notification.request.content.data?.href;
      const href = typeof raw === 'string' ? raw : null;
      if (href) {
        router.push(href as Href);
      }
    };

    void Notifications.getLastNotificationResponseAsync().then((response) => {
      if (!response) return;
      const age = Date.now() - response.notification.date;
      if (age > 90_000) return;
      pushHref(response);
    });

    const sub = Notifications.addNotificationResponseReceivedListener(pushHref);
    return () => sub.remove();
  }, []);

  if (!loaded || !authHydrated || !userHydrated || !appPrefsHydrated) {
    return (
      <View style={styles.boot}>
        <Text variant="h2" style={styles.bootTitle}>
          Project skin
        </Text>
        {__DEV__ ? (
          <Text variant="caption" color={colors.textMuted} style={styles.bootThemeId}>
            {THEME_ID}
          </Text>
        ) : null}
        <ActivityIndicator color={colors.accent} style={styles.bootSpinner} />
      </View>
    );
  }

  return (
    <AppProviders>
      <NavigationRootAuthSync />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="profile-setup" />
        <Stack.Screen name="(app)" />
        <Stack.Screen name="+not-found" />
      </Stack>
    </AppProviders>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  bootTitle: { marginBottom: spacing.sm, textAlign: 'center' },
  bootThemeId: { marginBottom: spacing.md, textAlign: 'center' },
  bootSpinner: { marginTop: spacing.sm },
});
