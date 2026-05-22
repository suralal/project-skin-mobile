import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';

import { featureFlags } from '@/core/app/featureFlags';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { useIsPro, useSubscriptionStore } from '@/store/subscriptionStore';

const BENEFITS = [
  'Deeper recommendation cards on Home (when your report has them).',
  'Twin chat and exports will honor Pro limits once billing is live.',
  'Support ongoing development — thank you.',
];

export function SubscriptionSection() {
  const isPro = useIsPro();
  const tier = useSubscriptionStore((s) => s.tier);
  const expiresAt = useSubscriptionStore((s) => s.expiresAt);
  const lastSyncedAt = useSubscriptionStore((s) => s.lastSyncedAt);
  const syncFromServer = useSubscriptionStore((s) => s.syncFromServer);
  const activateDevProPreview = useSubscriptionStore((s) => s.activateDevProPreview);
  const clearToFree = useSubscriptionStore((s) => s.clearToFree);

  const [syncing, setSyncing] = useState(false);

  if (!featureFlags.subscriptions) {
    return null;
  }

  const onSync = async () => {
    setSyncing(true);
    try {
      await syncFromServer();
    } finally {
      setSyncing(false);
    }
  };

  const onRestore = () => {
    Alert.alert(
      'Restore purchases',
      'App Store and Google Play restore flows will run here once OmniSkin billing is connected.',
      [{ text: 'OK' }],
    );
  };

  return (
    <View style={styles.card}>
      <Text variant="h2">OmniSkin Pro</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        {isPro
          ? 'You have Pro access on this device (synced or preview).'
          : 'You are on the free tier. Upgrade when in-app purchases go live.'}
      </Text>

      <View style={[styles.badge, isPro ? styles.badgePro : styles.badgeFree]}>
        <Text variant="caption" color={isPro ? colors.onAccent : colors.text} style={styles.badgeText}>
          {isPro ? 'Pro active' : `Tier: ${tier}`}
        </Text>
      </View>

      {expiresAt && isPro ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.meta}>
          Renews or expires: {new Date(expiresAt).toLocaleDateString()}
        </Text>
      ) : null}

      {lastSyncedAt ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.meta}>
          Last subscription sync: {new Date(lastSyncedAt).toLocaleString()}
        </Text>
      ) : null}

      <Text variant="h2" style={styles.benefitsTitle}>
        Pro includes
      </Text>
      {BENEFITS.map((line) => (
        <Text key={line} variant="caption" color={colors.textSecondary} style={styles.bullet}>
          • {line}
        </Text>
      ))}

      <View style={styles.actions}>
        {syncing ? (
          <ActivityIndicator color={colors.accent} />
        ) : (
          <Button label="Sync subscription status" variant="secondary" onPress={() => void onSync()} />
        )}
        <Button label="Restore purchases" variant="ghost" onPress={onRestore} />
        {__DEV__ ? (
          <>
            <Button label="[Dev] Simulate Pro (1 year)" onPress={activateDevProPreview} />
            <Button label="[Dev] Reset to Free" variant="ghost" onPress={clearToFree} />
          </>
        ) : null}
      </View>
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
  lead: { marginTop: spacing.sm, marginBottom: spacing.base },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
    marginBottom: spacing.sm,
  },
  badgePro: { backgroundColor: colors.accentSolid },
  badgeFree: {
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: { fontWeight: '700' },
  meta: { marginBottom: spacing.xs },
  benefitsTitle: { marginTop: spacing.base, marginBottom: spacing.sm },
  bullet: { marginBottom: spacing.xs },
  actions: { marginTop: spacing.base, gap: spacing.sm },
});
