import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function TabLayout() {
  const { colorScheme, brand } = useAppTheme();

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
      <AppTabs />
    </ThemeProvider>
  );
}
