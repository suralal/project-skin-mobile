import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { featureFlags } from '@/core/app/featureFlags';
import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

import { EnvironmentLiveCard } from './EnvironmentLiveCard';

function EnvironmentOff() {
  const [granted, setGranted] = useState<boolean | null>(null);

  useEffect(() => {
    void Location.getForegroundPermissionsAsync().then((r) => {
      setGranted(r.status === Location.PermissionStatus.GRANTED);
    });
  }, []);

  return (
    <View style={styles.card}>
      <Text variant="h2">Environment</Text>
      <Text variant="caption" color={colors.textSecondary} style={styles.body}>
        Weather, UV, AQI, and pollen (EP-08) will personalize tips. Flip `featureFlags.exposome` when you want the
        live widget.
      </Text>
      {granted === false ? (
        <Text variant="caption" color={colors.accent} style={{ marginTop: spacing.sm }}>
          Location is off — enable in OS Settings when you want place-aware nudges.
        </Text>
      ) : granted === true ? (
        <Text variant="caption" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
          Location on — readings will populate when EP-08 is enabled.
        </Text>
      ) : null}
    </View>
  );
}

/** EP-08 / EP-04 — environment widget (live when `featureFlags.exposome`). */
export function EnvironmentPlaceholder() {
  if (featureFlags.exposome) {
    return <EnvironmentLiveCard />;
  }
  return <EnvironmentOff />;
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  body: { marginTop: spacing.sm },
});
