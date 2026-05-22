import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

/** Foreground presentation — call once at app startup (native only). */
export function registerNotificationHandler() {
  if (Platform.OS === 'web') return;

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      // Android: `false` can suppress heads-up per Expo docs; keep quiet on iOS.
      shouldPlaySound: Platform.OS === 'android',
      shouldSetBadge: false,
    }),
  });
}
