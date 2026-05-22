import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Redirect, Tabs } from 'expo-router';
import type { ComponentProps } from 'react';

import { featureFlags } from '@/core/app/featureFlags';
import { routes } from '@/core/navigation/routes';
import { mainTabs } from '@/core/navigation/tabConfig';
import { colors } from '@/core/theme/tokens';
import { useAuthStore } from '@/store/authStore';
import { useUserStore } from '@/store/userStore';
import { useClientOnlyValue } from '@/hooks/useClientOnlyValue';

function TabIcon({ name, color }: { name: ComponentProps<typeof FontAwesome>['name']; color: string }) {
  return <FontAwesome size={22} name={name} color={color} style={{ marginBottom: -2 }} />;
}

export default function AppTabsLayout() {
  const token = useAuthStore((s) => s.accessToken);
  const profileSetupSeen = useUserStore((s) => s.profileSetupSeen);

  if (!token) {
    return <Redirect href={routes.auth.login} />;
  }

  if (!profileSetupSeen) {
    return <Redirect href={routes.onboarding.identity} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: useClientOnlyValue(false, true),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.accent,
        headerTitleStyle: { color: colors.text, fontWeight: '600' },
        headerShadowVisible: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          borderTopWidth: 1,
        },
      }}>
      {mainTabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            href: tab.featureFlag && !featureFlags[tab.featureFlag] ? null : undefined,
            tabBarIcon: ({ color }) => <TabIcon name={tab.icon} color={color} />,
          }}
        />
      ))}
      <Tabs.Screen
        name="report/[sessionId]"
        options={{
          href: null,
          title: 'Report',
          tabBarIcon: () => null,
        }}
      />
      <Tabs.Screen
        name="dermatology"
        options={{
          href: null,
          title: 'Dermatology',
          tabBarIcon: () => null,
        }}
      />
    </Tabs>
  );
}
