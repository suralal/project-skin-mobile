import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

import { routes } from '@/core/navigation/routes';

const CHANNEL_ID = 'omniskin-default';

export const NOTIFICATION_IDS = {
  weeklyScan: 'omniskin-weekly-scan',
  eveningRoutine: 'omniskin-evening-routine',
} as const;

export async function ensureAndroidNotificationChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'OmniSkin',
    importance: Notifications.AndroidImportance.DEFAULT,
    lightColor: '#8A96F7',
  });
}

async function safeCancel(id: string) {
  try {
    await Notifications.cancelScheduledNotificationAsync(id);
  } catch {
    // not scheduled
  }
}

export type LocalReminderPrefs = {
  weeklyScan: boolean;
  eveningRoutine: boolean;
};

/**
 * Applies local-only schedules (EP-09). Remote/push can replace this later.
 * Call after permission is granted and when prefs change.
 */
export async function syncLocalReminderSchedules(prefs: LocalReminderPrefs) {
  if (Platform.OS === 'web') return;

  try {
    await ensureAndroidNotificationChannel();
    await Promise.all([safeCancel(NOTIFICATION_IDS.weeklyScan), safeCancel(NOTIFICATION_IDS.eveningRoutine)]);

    if (prefs.weeklyScan) {
      await Notifications.scheduleNotificationAsync({
        identifier: NOTIFICATION_IDS.weeklyScan,
        content: {
          title: 'Skin check-in',
          body: 'Take a guided scan to see how your skin is trending.',
          data: { href: routes.app.upload },
          ...(Platform.OS === 'android' ? { sound: 'default' } : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
          weekday: 3,
          hour: 10,
          minute: 0,
        },
      });
    }

    if (prefs.eveningRoutine) {
      await Notifications.scheduleNotificationAsync({
        identifier: NOTIFICATION_IDS.eveningRoutine,
        content: {
          title: 'Evening routine',
          body: 'Log products or wind down your skin routine.',
          data: { href: routes.app.ledger },
          ...(Platform.OS === 'android' ? { sound: 'default' } : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          channelId: Platform.OS === 'android' ? CHANNEL_ID : undefined,
          hour: 20,
          minute: 30,
        },
      });
    }
  } catch (e) {
    console.warn('[OmniSkin notifications]', e);
  }
}

export async function getNotificationPermissionStatus() {
  if (Platform.OS === 'web') return null;
  const s = await Notifications.getPermissionsAsync();
  return s.status;
}

export async function requestNotificationPermission() {
  if (Platform.OS === 'web') return null;
  const s = await Notifications.requestPermissionsAsync();
  return s.status;
}
