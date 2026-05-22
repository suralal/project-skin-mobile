import { Redirect, router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, pastel, rgbaFromHex, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useAppPrefsStore } from '@/store/appPrefsStore';
import { useAuthStore } from '@/store/authStore';

export function WelcomeScreen() {
  const token = useAuthStore((s) => s.accessToken);
  const setWelcome = useAppPrefsStore((s) => s.setMarketingWelcomeSeen);
  const pulse = useRef(new Animated.Value(0.25)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      if (mounted) setReduceMotion(v);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.55, duration: 3200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.2, duration: 3200, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, reduceMotion]);

  const continueToAuth = async (href: typeof routes.auth.login | typeof routes.auth.register) => {
    await setWelcome();
    router.replace(href);
  };

  if (token) {
    return <Redirect href={routes.app.tabs} />;
  }

  return (
    <Screen scroll={false}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glow,
          {
            opacity: reduceMotion ? 0.35 : pulse,
            backgroundColor: rgbaFromHex(pastel.lavender, 0.45),
          },
        ]}
      />
      <View style={styles.content}>
        <Text variant="h1" style={styles.headline}>
          Figure out what your skin actually needs — in under three minutes.
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.support}>
          Guided onboarding, then your first check-in when you are ready. No spammy upsells.
        </Text>

        <View style={styles.actions}>
          <Button label="Create account" onPress={() => void continueToAuth(routes.auth.register)} />
          <Button
            label="Sign in"
            variant="secondary"
            onPress={() => void continueToAuth(routes.auth.login)}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => void continueToAuth(routes.auth.login)}
            style={styles.skip}>
            <Text variant="caption" color={colors.textSecondary}>
              Skip intro
            </Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    top: '18%',
    alignSelf: 'center',
    width: 280,
    height: 280,
    borderRadius: 200,
  },
  content: { flex: 1, justifyContent: 'flex-end', paddingBottom: spacing['2xl'] },
  headline: { marginBottom: spacing.base },
  support: { marginBottom: spacing['3xl'] },
  actions: { gap: spacing.base },
  skip: { alignSelf: 'center', padding: spacing.md },
});
