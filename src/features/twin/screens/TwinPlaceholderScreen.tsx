import { colors, spacing } from '@/core/theme/tokens';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

export function TwinPlaceholderScreen() {
  return (
    <Screen scroll>
      <Text variant="h1">Digital Twin</Text>
      <Text variant="body" color={colors.textSecondary} style={{ marginTop: spacing.sm }}>
        `GET /twin/me` is stubbed in Phase 1. RAG chat and memory land in Phase 2–3 (OmniSkin EP-11).
      </Text>
    </Screen>
  );
}
