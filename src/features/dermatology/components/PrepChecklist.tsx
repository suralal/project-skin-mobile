import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

const ITEMS: { id: string; label: string; hint: string }[] = [
  {
    id: 'photos',
    label: 'Recent skin photos',
    hint: 'Include your latest OmniSkin scans if you have them.',
  },
  {
    id: 'products',
    label: 'Product list',
    hint: 'Bring or open your Routine tab so ingredients are easy to review.',
  },
  {
    id: 'timeline',
    label: 'Symptom timeline',
    hint: 'When it started, what makes it better or worse.',
  },
  {
    id: 'questions',
    label: 'Your questions',
    hint: 'Write 2–3 priorities so you don’t forget in the visit.',
  },
];

/** Simple visit-prep checklist (local state; EP-10). */
export function PrepChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const toggle = useCallback((id: string) => {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <View style={styles.wrap}>
      <Text variant="h2" style={styles.title}>
        Before your appointment
      </Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.sub}>
        Tap items as you gather them. This list stays on this device until you leave the screen.
      </Text>
      {ITEMS.map((item) => {
        const checked = Boolean(done[item.id]);
        return (
          <Pressable
            key={item.id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked }}
            onPress={() => toggle(item.id)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
            <View style={[styles.bubble, checked && styles.bubbleOn]}>
              {checked ? (
                <Text variant="caption" color={colors.onAccent} style={styles.check}>
                  ✓
                </Text>
              ) : null}
            </View>
            <View style={styles.textCol}>
              <Text variant="body" style={checked ? styles.labelDone : undefined}>
                {item.label}
              </Text>
              <Text variant="caption" color={colors.textSecondary}>
                {item.hint}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.xl },
  title: { marginBottom: spacing.sm },
  sub: { marginBottom: spacing.base },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowPressed: { opacity: 0.9 },
  bubble: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  bubbleOn: { backgroundColor: colors.accentSolid, borderColor: colors.accentSolid },
  check: { fontWeight: '700', lineHeight: 16 },
  textCol: { flex: 1 },
  labelDone: { textDecorationLine: 'line-through', color: colors.textSecondary },
});
