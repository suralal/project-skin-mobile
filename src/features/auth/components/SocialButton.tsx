import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Apple } from 'lucide-react-native';

import { colors, radii, shadows, spacing } from '@/core/theme/tokens';

export type SocialBrand = 'google' | 'apple' | 'facebook';

type SocialButtonProps = {
  brand: SocialBrand;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

function GoogleGlyph() {
  return (
    <View style={styles.googleMark}>
      <Text style={styles.googleG}>G</Text>
    </View>
  );
}

function FacebookGlyph() {
  return (
    <View style={styles.fbMark}>
      <Text style={styles.fbF}>f</Text>
    </View>
  );
}

export function SocialButton({ brand, onPress, disabled, style }: SocialButtonProps) {
  const iconColor = colors.icon;
  const icon =
    brand === 'google' ? (
      <GoogleGlyph />
    ) : brand === 'apple' ? (
      <Apple size={22} color={iconColor} strokeWidth={1.25} />
    ) : (
      <FacebookGlyph />
    );

  const label = brand === 'google' ? 'Google' : brand === 'apple' ? 'Apple' : 'Facebook';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        shadows.softSquare,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Continue with ${label}`}
      accessibilityState={{ disabled: Boolean(disabled) }}>
      {icon}
      <Text style={styles.caption}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 13,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 92,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.987 }],
  },
  disabled: {
    opacity: 0.45,
  },
  caption: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: -0.15,
  },
  googleMark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  googleG: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.icon,
    marginTop: -1,
  },
  fbMark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceMuted,
  },
  fbF: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.icon,
    marginTop: -2,
  },
});
