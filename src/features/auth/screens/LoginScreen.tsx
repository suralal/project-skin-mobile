import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { loginRequest } from '@/api/auth';
import { isDemoAuthAllowed } from '@/core/config/demoAuth';
import { signInWithDemoSessionToDashboard } from '@/core/dev/devLoginBypass';
import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { AuthInput } from '@/features/auth/components/AuthInput';
import { GradientButton } from '@/features/auth/components/GradientButton';
import { PastelAuthSocialRow } from '@/features/auth/components/PastelAuthSocialRow';
import { PastelOrb } from '@/features/auth/components/PastelOrb';
import { useAuthScreenLayout } from '@/features/auth/hooks/useAuthScreenLayout';
import { navigateAfterAuth } from '@/features/auth/completeAuthNavigation';
import { normalizeLoginIdentifier, loginSchema, type LoginForm } from '@/schemas/auth';
import { mapAuthError } from '@/features/auth/utils/mapAuthError';

export function LoginScreen() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [demoLoginBusy, setDemoLoginBusy] = useState(false);
  const layout = useAuthScreenLayout();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '' },
  });

  const onEmailPasswordSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const id = normalizeLoginIdentifier(values.identifier);
      const data = await loginRequest(id, values.password);
      await navigateAfterAuth('login', data);
    } catch (e) {
      setSubmitError(mapAuthError(e));
    }
  });

  const onLogInPress = () => {
    if (isDemoAuthAllowed()) {
      setSubmitError(null);
      setDemoLoginBusy(true);
      void signInWithDemoSessionToDashboard()
        .catch((e) => setSubmitError(mapAuthError(e)))
        .finally(() => setDemoLoginBusy(false));
      return;
    }
    void onEmailPasswordSubmit();
  };

  return (
    <Screen scroll>
      <StatusBar style="dark" />
      <View
        style={[
          styles.inner,
          { paddingBottom: layout.bottomPad },
        ]}>
        <View style={[styles.orbSlot, { marginTop: layout.orbTop }]}>
          <PastelOrb size={176} />
        </View>

        <Text variant="h1" style={[styles.title, { marginTop: layout.titleTop }]}>
          Welcome back
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          Log in to continue your journey
        </Text>

        <View style={styles.fieldGap}>
          <Controller
            control={control}
            name="identifier"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Email or phone number"
                autoCapitalize="none"
                keyboardType="default"
                autoComplete="username"
                textContentType="username"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.identifier ? (
            <Text variant="caption" color={colors.danger} style={styles.fieldError}>
              {errors.identifier.message}
            </Text>
          ) : null}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Password"
                autoComplete="password"
                textContentType="password"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                passwordToggle
              />
            )}
          />
          {errors.password ? (
            <Text variant="caption" color={colors.danger} style={styles.fieldError}>
              {errors.password.message}
            </Text>
          ) : null}
        </View>

        <Pressable
          onPress={() =>
            Alert.alert(
              'Forgot password',
              'Password reset will be available when your backend exposes a recovery flow.',
            )
          }
          style={styles.forgotWrap}
          hitSlop={8}>
          <Text variant="caption" color={colors.accent} style={styles.forgot}>
            Forgot password?
          </Text>
        </Pressable>

        {submitError ? (
          <Text variant="caption" color={colors.danger} style={styles.banner}>
            {submitError}
          </Text>
        ) : null}

        <GradientButton
          label="Log in"
          onPress={() => void onLogInPress()}
          loading={isSubmitting || demoLoginBusy}
          disabled={isSubmitting || demoLoginBusy}
          style={styles.cta}
        />

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text variant="caption" color={colors.textSecondary} style={styles.dividerText}>
            or continue with
          </Text>
          <View style={styles.dividerLine} />
        </View>

        <PastelAuthSocialRow
          variant="login"
          disabled={isSubmitting || demoLoginBusy}
          onError={(m) => setSubmitError(m)}
        />

        <Link href={routes.auth.register} asChild>
          <Pressable style={styles.footerPress} hitSlop={12}>
            <Text variant="body" color={colors.textSecondary}>
              New here?{' '}
              <Text variant="body" color={colors.text} style={styles.linkEm}>
                Sign up
              </Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingTop: spacing.sm,
  },
  orbSlot: {
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    color: colors.text,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing['2xl'],
    paddingHorizontal: spacing.sm,
  },
  fieldGap: {
    gap: spacing.md + 2,
  },
  fieldError: {
    marginTop: -spacing.xs,
    marginLeft: spacing.xs,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  forgot: { fontWeight: '600' },
  banner: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  cta: {
    marginTop: spacing.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing['3xl'],
    marginBottom: spacing.xs,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  dividerText: {
    flexShrink: 0,
  },
  footerPress: {
    marginTop: spacing['2xl'],
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  linkEm: {
    fontWeight: '700',
  },
});
