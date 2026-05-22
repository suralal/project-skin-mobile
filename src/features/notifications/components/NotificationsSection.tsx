import { useCallback, useEffect, useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, Switch, View } from 'react-native';

import { featureFlags } from '@/core/app/featureFlags';
import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';
import {
  getNotificationPermissionStatus,
  requestNotificationPermission,
} from '@/notifications/scheduleLocal';
import { useNotificationPrefsStore } from '@/store/notificationPrefsStore';

function Row({
  title,
  subtitle,
  value,
  onValueChange,
  disabled,
}: {
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowText}>
        <Text variant="body" style={styles.rowTitle}>
          {title}
        </Text>
        <Text variant="caption" color={colors.textSecondary}>
          {subtitle}
        </Text>
      </View>
      <Switch
        accessibilityLabel={title}
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: colors.border, true: colors.accent }}
        thumbColor={colors.surface}
      />
    </View>
  );
}

/** EP-09 — local smart reminders (schedules); push server integration later. */
export function NotificationsSection() {
  const weekly = useNotificationPrefsStore((s) => s.weeklyScanReminder);
  const evening = useNotificationPrefsStore((s) => s.eveningRoutineReminder);
  const setWeekly = useNotificationPrefsStore((s) => s.setWeeklyScanReminder);
  const setEvening = useNotificationPrefsStore((s) => s.setEveningRoutineReminder);

  const [perm, setPerm] = useState<string | null>(null);

  const refreshPerm = useCallback(() => {
    void getNotificationPermissionStatus().then((s) => setPerm(s ?? null));
  }, []);

  useEffect(() => {
    refreshPerm();
  }, [refreshPerm]);

  if (!featureFlags.smartNotifications) {
    return null;
  }

  if (Platform.OS === 'web') {
    return (
      <View style={styles.card}>
        <Text variant="h2">Notifications</Text>
        <Text variant="body" color={colors.textSecondary} style={styles.lead}>
          Local reminders run on iOS and Android in this build. Open the app on a device to opt in.
        </Text>
      </View>
    );
  }

  const ensurePermForEnable = async (): Promise<boolean> => {
    let status = await getNotificationPermissionStatus();
    if (status !== 'granted') {
      status = await requestNotificationPermission();
    }
    refreshPerm();
    if (status !== 'granted') {
      Alert.alert(
        'Notifications off',
        'Enable notifications for OmniSkin in system Settings to receive reminders.',
        [
          { text: 'Not now', style: 'cancel' },
          { text: 'Open Settings', onPress: () => void Linking.openSettings() },
        ],
      );
      return false;
    }
    return true;
  };

  const onWeekly = async (next: boolean) => {
    if (!next) {
      await setWeekly(false);
      return;
    }
    if (!(await ensurePermForEnable())) return;
    await setWeekly(true);
  };

  const onEvening = async (next: boolean) => {
    if (!next) {
      await setEvening(false);
      return;
    }
    if (!(await ensurePermForEnable())) return;
    await setEvening(true);
  };

  return (
    <View style={styles.card}>
      <Text variant="h2">Notifications</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        Local schedules only — no server push yet. Tap a reminder to open the right screen when the notification
        fires.
      </Text>

      <Text variant="caption" color={colors.textSecondary} style={styles.perm}>
        Permission: {perm == null ? '…' : perm === 'granted' ? 'granted' : perm}
      </Text>

      <Row
        title="Weekly skin scan"
        subtitle="Tuesdays at 10:00 — nudge to run a guided check-in."
        value={weekly}
        onValueChange={(v) => void onWeekly(v)}
      />
      <Row
        title="Evening routine"
        subtitle="Daily at 20:30 — log products or prep for bed."
        value={evening}
        onValueChange={(v) => void onEvening(v)}
      />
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
  lead: { marginTop: spacing.sm, marginBottom: spacing.md },
  perm: { marginBottom: spacing.base },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.base,
  },
  rowText: { flex: 1, paddingRight: spacing.sm },
  rowTitle: { fontWeight: '600', marginBottom: spacing.xs },
});
