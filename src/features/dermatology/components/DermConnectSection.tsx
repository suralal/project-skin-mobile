import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { featureFlags } from '@/core/app/featureFlags';
import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

/** Settings entry point for EP-10 (hidden-stack hub). */
export function DermConnectSection() {
  if (!featureFlags.dermConnect) {
    return null;
  }

  return (
    <View style={styles.card}>
      <Text variant="h2">Dermatology</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.body}>
        Prepare for visits, open educational resources, and jump to your scan history. Partner scheduling will live
        here next.
      </Text>
      <Button label="Dermatology hub" onPress={() => router.push(routes.app.dermatology)} />
    </View>
  );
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
  body: { marginTop: spacing.sm, marginBottom: spacing.base },
});
