import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';
import { Check, ChevronLeft } from 'lucide-react-native';

import { registerRequest } from '@/api/auth';
import { routes } from '@/core/navigation/routes';
import { colors, radii, shadows, spacing } from '@/core/theme/tokens';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { AuthInput } from '@/features/auth/components/AuthInput';
import { GradientButton } from '@/features/auth/components/GradientButton';
import { PastelAuthSocialRow } from '@/features/auth/components/PastelAuthSocialRow';
import { PastelOrb } from '@/features/auth/components/PastelOrb';
import { useAuthScreenLayout } from '@/features/auth/hooks/useAuthScreenLayout';
import { navigateAfterAuth } from '@/features/auth/completeAuthNavigation';
import { signupSchema, type SignupForm } from '@/schemas/auth';
import { mapAuthError } from '@/features/auth/utils/mapAuthError';

function passwordChecks(pw: string) {
  return {
    length: pw.length >= 10,
    letter: /[a-zA-Z]/.test(pw),
    number: /\d/.test(pw),
  };
}

export function SignupScreen() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const layout = useAuthScreenLayout();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
    },
  });

  const passwordValue = useWatch({ control, name: 'password' }) ?? '';
  const checks = useMemo(() => passwordChecks(passwordValue), [passwordValue]);
  const allChecks = checks.length && checks.letter && checks.number;

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const data = await registerRequest(values.email.trim().toLowerCase(), values.password);
      await navigateAfterAuth('register', data);
    } catch (e) {
      setSubmitError(mapAuthError(e));
    }
  });

  const onBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace(routes.auth.login);
  };

  return (
    <Screen scroll>
      <StatusBar style="dark" />
      <View style={[styles.topBar]}>
        <Pressable
          onPress={onBack}
          style={[styles.backBtn, shadows.softSquare]}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <ChevronLeft size={22} color={colors.icon} strokeWidth={1.25} />
        </Pressable>
      </View>

      <View
        style={[
          styles.inner,
          { paddingBottom: layout.bottomPad },
        ]}>
        <View style={[styles.orbSlot, { marginTop: layout.orbTop }]}>
          <PastelOrb size={168} />
        </View>

        <Text variant="h1" style={[styles.title, { marginTop: layout.titleTop }]}>
          Create your account
        </Text>
        <Text variant="body" color={colors.textSecondary} style={styles.subtitle}>
          Join and start your personalized journey
        </Text>

        <View style={styles.fieldGap}>
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Full name"
                autoComplete="name"
                textContentType="name"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.fullName ? (
            <Text variant="caption" color={colors.danger} style={styles.fieldError}>
              {errors.fullName.message}
            </Text>
          ) : null}

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Email address"
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.email ? (
            <Text variant="caption" color={colors.danger} style={styles.fieldError}>
              {errors.email.message}
            </Text>
          ) : null}

          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Phone number"
                keyboardType="phone-pad"
                autoComplete="tel"
                textContentType="telephoneNumber"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
              />
            )}
          />
          {errors.phone ? (
            <Text variant="caption" color={colors.danger} style={styles.fieldError}>
              {errors.phone.message}
            </Text>
          ) : null}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <AuthInput
                placeholder="Password"
                autoComplete="new-password"
                textContentType="newPassword"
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

          <View style={[styles.hintCard, shadows.card]}>
            <HintRow ok={checks.length} label="At least 10 characters" />
            <HintRow ok={checks.letter} label="One letter" />
            <HintRow ok={checks.number} label="One number" />
            {allChecks ? (
              <View style={styles.hintOkRow}>
                <Check size={16} color={colors.success} strokeWidth={2.25} />
                <Text variant="caption" color={colors.success} style={styles.hintOkText}>
                  Your password looks strong
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {submitError ? (
          <Text variant="caption" color={colors.danger} style={styles.banner}>
            {submitError}
          </Text>
        ) : null}

        <GradientButton
          label="Sign up"
          onPress={() => void onSubmit()}
          loading={isSubmitting}
          disabled={isSubmitting}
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
          variant="register"
          disabled={isSubmitting}
          onError={(m) => setSubmitError(m)}
        />

        <Link href={routes.auth.login} asChild>
          <Pressable style={styles.footerPress} hitSlop={12}>
            <Text variant="body" color={colors.textSecondary}>
              Already have an account?{' '}
              <Text variant="body" color={colors.text} style={styles.loginEm}>
                Log in
              </Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}

function HintRow({ ok, label }: { ok: boolean; label: string }) {
  return (
    <View style={styles.hintRow}>
      <Check size={16} color={ok ? colors.success : colors.icon} strokeWidth={1.75} />
      <Text variant="caption" color={ok ? colors.textSecondary : colors.textMuted} style={styles.hintLabel}>
        {label}
      </Text>
    </View>
  );
}

/** Route compatibility — `app/(auth)/register.tsx` imports `RegisterScreen`. */
export const RegisterScreen = SignupScreen;

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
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
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  fieldGap: {
    gap: spacing.md + 2,
  },
  fieldError: {
    marginTop: -spacing.xs,
    marginLeft: spacing.xs,
  },
  hintCard: {
    marginTop: spacing.sm,
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  hintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  hintLabel: {
    fontWeight: '500',
  },
  hintOkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  hintOkText: {
    fontWeight: '600',
  },
  banner: {
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  cta: {
    marginTop: spacing.lg,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing['2xl'],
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
  loginEm: {
    fontWeight: '700',
  },
});
