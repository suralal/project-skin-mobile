import type { ComponentProps } from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import type { FeatureFlagKey } from '@/core/app/featureFlags';

/**
 * Tab bar definition — keep route `name` aligned with files in `app/(app)/`.
 * Add tabs here when you add new primary surfaces (e.g. Ledger for EP-05).
 */
export type TabName = 'index' | 'upload' | 'history' | 'ledger' | 'twin' | 'settings';

export type TabDefinition = {
  name: TabName;
  title: string;
  icon: ComponentProps<typeof FontAwesome>['name'];
  /** When set, tab is hidden unless the flag is true (see `app/(app)/_layout.tsx`). */
  featureFlag?: FeatureFlagKey;
};

export const mainTabs: TabDefinition[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'upload', title: 'Scan', icon: 'camera' },
  { name: 'history', title: 'History', icon: 'history' },
  { name: 'ledger', title: 'Routine', icon: 'list', featureFlag: 'productLedger' },
  { name: 'twin', title: 'Twin', icon: 'comments' },
  { name: 'settings', title: 'Settings', icon: 'cog' },
];
