import { ActivityIndicator, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight } from 'lucide-react-native';

import { colors, gradientCta, radii, spacing } from '@/core/theme/tokens';

type GradientButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

/** Full-width CTA — soft pastel multi-stop gradient + arrow. */
export function GradientButton({ label, onPress, disabled, loading, style }: GradientButtonProps) {
  const inactive = Boolean(disabled || loading);

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      style={({ pressed }) => [styles.pressWrap, pressed && !inactive && styles.pressed, style]}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive }}>
      <LinearGradient
        colors={gradientCta}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.gradient, inactive && styles.dimmed]}>
        <View style={styles.inner}>
          {loading ? (
            <ActivityIndicator color={colors.onAccent} />
          ) : (
            <>
              <Text style={styles.label}>{label}</Text>
              <View style={styles.iconCircle}>
                <ArrowRight size={18} color={colors.onAccent} strokeWidth={2} />
              </View>
            </>
          )}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressWrap: {
    borderRadius: radii.xl,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 14,
    elevation: 5,
  },
  pressed: {
    opacity: 0.94,
    transform: [{ scale: 0.992 }],
  },
  gradient: {
    borderRadius: radii.xl,
    overflow: 'hidden',
    paddingVertical: spacing.md + 4,
    paddingHorizontal: spacing.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: -0.2,
    color: colors.onAccent,
    textShadowColor: 'rgba(15, 23, 42, 0.18)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  dimmed: {
    opacity: 0.5,
  },
});
