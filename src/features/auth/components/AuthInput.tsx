import { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

import { colors, radii, shadows, spacing } from '@/core/theme/tokens';

export type AuthInputProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  rightAccessory?: ReactNode;
  passwordToggle?: boolean;
};

/**
 * Rounded iOS-style field — white glass, hairline border, soft lift shadow.
 */
export function AuthInput({
  containerStyle,
  rightAccessory,
  passwordToggle,
  style,
  secureTextEntry,
  ...rest
}: AuthInputProps) {
  const [hidden, setHidden] = useState(true);
  const effectiveSecure = passwordToggle ? hidden : Boolean(secureTextEntry);
  const iconColor = colors.icon;

  return (
    <View style={[styles.field, shadows.authField, containerStyle]}>
      <TextInput
        placeholderTextColor={colors.textMuted}
        secureTextEntry={effectiveSecure}
        style={[styles.input, style]}
        {...rest}
      />
      {passwordToggle ? (
        <Pressable
          hitSlop={12}
          onPress={() => setHidden((v) => !v)}
          style={styles.rightSlot}
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'Show password' : 'Hide password'}>
          {hidden ? (
            <Eye size={20} color={iconColor} strokeWidth={1.25} />
          ) : (
            <EyeOff size={20} color={iconColor} strokeWidth={1.25} />
          )}
        </Pressable>
      ) : rightAccessory ? (
        <View style={styles.rightSlot}>{rightAccessory}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    minHeight: 54,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: spacing.base,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.15,
    color: colors.text,
  },
  rightSlot: {
    paddingRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
