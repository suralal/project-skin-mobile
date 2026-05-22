import { router } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';

import { logoutRequest } from '@/api/auth';
import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { DermConnectSection } from '@/features/dermatology';
import { NotificationsSection } from '@/features/notifications';
import { SubscriptionSection } from '@/features/subscriptions';
import { useAuthStore } from '@/store/authStore';

export function SettingsScreen() {
  const clearSession = useAuthStore((s) => s.clearSession);

  const signOut = () => {
    Alert.alert('Sign out', 'You will need to sign in again to view your data.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          try {
            await logoutRequest();
          } catch {
            // still clear local session
          }
          await clearSession();
          router.replace(routes.auth.login);
        },
      },
    ]);
  };

  return (
    <Screen scroll>
      <Text variant="h1">Settings</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        Account, privacy, notifications, and connections will map to OmniSkin EP-01 / EP-12 / EP-08.
      </Text>

      <NotificationsSection />

      <DermConnectSection />

      <SubscriptionSection />

      <View style={styles.block}>
        <Button label="Sign out" variant="secondary" onPress={signOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginTop: spacing.sm, marginBottom: spacing['2xl'] },
  block: { gap: spacing.base },
});
