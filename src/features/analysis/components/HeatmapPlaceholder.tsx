import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

type Props = {
  imageUri: string | null;
};

/**
 * EP-03 US-03-06 placeholder — opacity “heatmap” until API returns segmentation / bboxes.
 */
export function HeatmapPlaceholder({ imageUri }: Props) {
  const [opacity, setOpacity] = useState(0.45);

  if (!imageUri) {
    return (
      <View style={styles.empty}>
        <Text variant="caption" color={colors.textSecondary}>
          No preview image for this session.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.section}>
      <Text variant="h2" style={styles.title}>
        Concern map
      </Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.sub}>
        Placeholder overlay (US-03-06). Real heatmap binds to inference masks when the API exposes them.
      </Text>

      <View style={styles.stage}>
        <Image source={{ uri: imageUri }} style={styles.photo} resizeMode="cover" />
        <View style={[styles.tintForehead, { opacity }]} pointerEvents="none" />
        <View style={[styles.tintCheekL, { opacity }]} pointerEvents="none" />
        <View style={[styles.tintCheekR, { opacity }]} pointerEvents="none" />
        <View style={[styles.tintChin, { opacity }]} pointerEvents="none" />
      </View>

      <Text variant="caption" color={colors.textSecondary} style={styles.sliderLabel}>
        Overlay strength (demo)
      </Text>
      <View style={styles.sliderRow}>
        <Pressable onPress={() => setOpacity(0.2)} accessibilityRole="button">
          <Text variant="caption" style={styles.link}>
            Low
          </Text>
        </Pressable>
        <Pressable onPress={() => setOpacity(0.55)} accessibilityRole="button">
          <Text variant="caption" style={styles.link}>
            Med
          </Text>
        </Pressable>
        <Pressable onPress={() => setOpacity(0.85)} accessibilityRole="button">
          <Text variant="caption" style={styles.link}>
            High
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing['2xl'] },
  title: { marginBottom: spacing.sm },
  sub: { marginBottom: spacing.base },
  stage: {
    borderRadius: 16,
    overflow: 'hidden',
    aspectRatio: 3 / 4,
    backgroundColor: colors.surfaceMuted,
  },
  photo: { ...StyleSheet.absoluteFillObject },
  tintForehead: {
    position: 'absolute',
    top: '8%',
    left: '22%',
    right: '22%',
    height: '18%',
    backgroundColor: colors.danger,
    borderRadius: 40,
  },
  tintCheekL: {
    position: 'absolute',
    top: '38%',
    left: '8%',
    width: '28%',
    height: '22%',
    backgroundColor: colors.warning,
    borderRadius: 36,
  },
  tintCheekR: {
    position: 'absolute',
    top: '38%',
    right: '8%',
    width: '28%',
    height: '22%',
    backgroundColor: colors.warning,
    borderRadius: 36,
  },
  tintChin: {
    position: 'absolute',
    bottom: '12%',
    left: '30%',
    right: '30%',
    height: '16%',
    backgroundColor: colors.success,
    borderRadius: 32,
  },
  sliderLabel: { marginTop: spacing.base },
  sliderRow: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.sm },
  link: { color: colors.accent, textDecorationLine: 'underline' },
  empty: { padding: spacing.xl, alignItems: 'center' },
});
