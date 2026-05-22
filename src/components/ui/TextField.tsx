import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { colors, radii, shadows, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
};

export function TextField({ label, error, style, secureTextEntry, ...rest }: TextFieldProps) {
  const [hidden, setHidden] = useState(secureTextEntry);

  return (
    <View style={styles.wrap}>
      <Text variant="caption" color={colors.textSecondary} style={styles.label}>
        {label}
      </Text>
      <TextInput
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, error ? styles.inputError : null, style]}
        secureTextEntry={hidden}
        {...rest}
      />
      {secureTextEntry ? (
        <Text variant="caption" color={colors.accent} onPress={() => setHidden(!hidden)} style={styles.toggle}>
          {hidden ? 'Show' : 'Hide'}
        </Text>
      ) : null}
      {error ? (
        <Text variant="caption" color={colors.danger} style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.base },
  label: { marginBottom: spacing.sm },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
    ...shadows.authField,
  },
  inputError: { borderColor: colors.danger },
  error: { marginTop: spacing.sm },
  toggle: { marginTop: spacing.sm, alignSelf: 'flex-end' },
});
