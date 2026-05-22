import { Link, Stack } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Text } from '@/components/ui/Text';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={styles.container}>
        <Text variant="h2">This screen does not exist.</Text>
        <Link href={routes.root} style={styles.link}>
          <Text variant="caption" color={colors.accent}>
            Go to home
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.base,
    backgroundColor: colors.backgroundAlt,
  },
  link: { marginTop: spacing.base },
});
