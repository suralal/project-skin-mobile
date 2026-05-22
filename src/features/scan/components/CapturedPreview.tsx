import { Image, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

type Props = {
  uri: string;
  onRetake: () => void;
  onConfirm: () => void;
  busy?: boolean;
};

/** Post-capture review with simple “framing ring” (EP-03 US-03-01 visual affordance). */
export function CapturedPreview({ uri, onRetake, onConfirm, busy }: Props) {
  return (
    <View style={styles.wrap}>
      <Text variant="h2" style={styles.title}>
        Review
      </Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.hint}>
        Face centered? Sharp? Even light? If not, retake for a more reliable score.
      </Text>

      <View style={styles.frameOuter}>
        <View style={styles.frameInner}>
          <Image source={{ uri }} style={styles.image} resizeMode="cover" />
        </View>
      </View>

      <View style={styles.actions}>
        <Button label="Retake" variant="secondary" onPress={onRetake} disabled={busy} />
        <Button label={busy ? 'Uploading…' : 'Use this photo'} onPress={onConfirm} loading={busy} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.base },
  title: { marginBottom: spacing.sm },
  hint: { marginBottom: spacing.base },
  frameOuter: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.accent,
    padding: spacing.sm,
    backgroundColor: colors.surfaceMuted,
  },
  frameInner: {
    borderRadius: 16,
    overflow: 'hidden',
    aspectRatio: 3 / 4,
  },
  image: { width: '100%', height: '100%' },
  actions: { gap: spacing.sm, marginTop: spacing.xl },
});
