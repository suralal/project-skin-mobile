import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@react-navigation/native';
import type { Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useEffect } from 'react';

import { registerNotificationHandler } from '@/notifications/initNotifications';
import { queryClient } from '@/core/query/queryClient';
import { colors } from '@/core/theme/tokens';

const navigationTheme: Theme = {
  dark: false,
  colors: {
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.danger,
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '400' },
    medium: { fontFamily: 'System', fontWeight: '500' },
    bold: { fontFamily: 'System', fontWeight: '700' },
    heavy: { fontFamily: 'System', fontWeight: '800' },
  },
};

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    registerNotificationHandler();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="dark" />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
