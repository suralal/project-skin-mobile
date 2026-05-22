import { Pressable, StyleSheet } from 'react-native';

import { colors, radii, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

/** Pill selector for dark surfaces — periwinkle fill when selected. */
export function SelectionChip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.accentSolid : colors.surface,
          borderColor: selected ? colors.accentSolid : colors.border,
        },
        pressed && styles.pressed,
      ]}>
      <Text variant="caption" color={selected ? colors.onAccent : colors.text}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  pressed: { opacity: 0.88 },
});
