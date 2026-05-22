import { featureFlags } from '@/core/app/featureFlags';

import { TwinChatScreen } from './TwinChatScreen';
import { TwinPlaceholderScreen } from './TwinPlaceholderScreen';

export function TwinScreen() {
  if (featureFlags.twinChat) {
    return <TwinChatScreen />;
  }
  return <TwinPlaceholderScreen />;
}
