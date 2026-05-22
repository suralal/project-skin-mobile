import { colors, spacing } from '@/core/theme/tokens';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export function HistoryPlaceholderScreen() {
  return (
    <Screen scroll>
      <Text variant="h1">History</Text>
      <Text variant="body" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
        Paginated analysis sessions (`GET /analysis/history`) will render here in Mobile Slice 7.
      </Text>
    </Screen>
  );
}
