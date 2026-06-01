import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AppTabs from '@/components/app-tabs';
import { AppThemeProvider, useAppTheme } from '@/contexts/app-theme-context';

function ThemedApp() {
  const { colorScheme, brand, isDark } = useAppTheme();

  const navigationTheme =
    colorScheme === 'dark'
      ? {
          ...DarkTheme,
          colors: {
            ...DarkTheme.colors,
            background: brand.screen,
            card: brand.white,
            text: brand.gray900,
            border: brand.gray200,
            primary: brand.magenta,
          },
        }
      : {
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            background: brand.screen,
            card: brand.white,
            text: brand.gray900,
            border: brand.gray200,
            primary: brand.magenta,
          },
        };

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppTabs />
    </ThemeProvider>
  );
}

export default function TabLayout() {
  return (
    <AppThemeProvider>
      <ThemedApp />
    </AppThemeProvider>
  );
}
