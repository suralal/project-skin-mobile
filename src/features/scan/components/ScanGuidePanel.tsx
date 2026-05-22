import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

/** EP-03 US-03-01 / US-03-02 — static coaching before capture (live preview comes with camera module upgrade). */
export function ScanGuidePanel() {
  return (
    <View style={styles.card}>
      <Text variant="h2" style={styles.heading}>
        Guided capture
      </Text>
      <Bullet text="Center your face in the frame — eyes near the top third, chin relaxed." />
      <Bullet text="Hold the phone at arm’s length; avoid extreme wide-angle distortion." />
      <Bullet text="Use soft, even light facing you. Avoid harsh overhead-only lighting (US-03-02)." />
      <Bullet text="Remove tinted glasses; keep hair off your eyes if you can." />
      <Text variant="caption" color={colors.textSecondary} style={styles.note}>
        After capture, you can review before upload. If the quality gate fails, we will tell you exactly why.
      </Text>
    </View>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <View style={styles.row}>
      <Text variant="body" color={colors.accent} style={styles.dot}>
        •
      </Text>
      <Text variant="body" style={styles.bulletText}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.xl,
  },
  heading: { marginBottom: spacing.md },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm },
  dot: { width: 20, marginTop: 2 },
  bulletText: { flex: 1, color: colors.text },
  note: { marginTop: spacing.md },
});
