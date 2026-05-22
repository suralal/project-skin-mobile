import * as WebBrowser from 'expo-web-browser';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

import { PrepChecklist } from '../components/PrepChecklist';

const AAD_FINDER = 'https://find-a-derm.aad.org/';
const AAD_SKIN_BASICS = 'https://www.aad.org/public/everyday-care';

export function DermatologyHubScreen() {
  const openFinder = () => {
    void WebBrowser.openBrowserAsync(AAD_FINDER);
  };

  const openSkinBasics = () => {
    void WebBrowser.openBrowserAsync(AAD_SKIN_BASICS);
  };

  return (
    <Screen scroll>
      <Text variant="h1">Dermatology care</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        Connect professional care alongside your OmniSkin tracking. In-network booking and telehealth integrations
        will replace these links when EP-10 backend work lands.
      </Text>

      <View style={styles.disclaimer}>
        <Text variant="caption" color={colors.danger} style={styles.disclaimerTitle}>
          Medical disclaimer
        </Text>
        <Text variant="caption" color={colors.textSecondary}>
          OmniSkin is a wellness and education tool, not a substitute for a licensed clinician. For urgent concerns
          (rapidly spreading rash, fever with rash, trouble breathing, eye involvement), seek emergency care.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button label="Find a dermatologist (AAD)" onPress={openFinder} />
        <Button label="AAD everyday skin care" variant="secondary" onPress={openSkinBasics} />
        <Button label="Open scan history" variant="ghost" onPress={() => router.push(routes.app.history)} />
      </View>

      <PrepChecklist />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginTop: spacing.sm, marginBottom: spacing.base },
  disclaimer: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    padding: spacing.base,
    borderWidth: 1,
    borderColor: colors.border,
  },
  disclaimerTitle: { fontWeight: '700', marginBottom: spacing.sm },
  actions: { marginTop: spacing.xl, gap: spacing.sm },
});
