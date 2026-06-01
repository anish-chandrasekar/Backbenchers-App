import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SystemUI from 'expo-system-ui';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { BrandDark, BrandLight, type BrandPalette } from '@/constants/brand';

const STORAGE_KEY = '@backbenchers/color-scheme';

export type AppColorScheme = 'light' | 'dark';

type AppThemeContextValue = {
  colorScheme: AppColorScheme;
  brand: BrandPalette;
  isDark: boolean;
  toggleColorScheme: () => void;
  setColorScheme: (scheme: AppColorScheme) => void;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useSystemColorScheme();
  const [colorScheme, setColorSchemeState] = useState<AppColorScheme>(
    systemScheme === 'dark' ? 'dark' : 'light',
  );
  useEffect(() => {
    let cancelled = false;

    async function loadPreference() {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (!cancelled && (stored === 'light' || stored === 'dark')) {
        setColorSchemeState(stored);
      }
    }

    void loadPreference();
    return () => {
      cancelled = true;
    };
  }, []);

  const brand: BrandPalette = useMemo(
    () => (colorScheme === 'dark' ? BrandDark : BrandLight),
    [colorScheme],
  );

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(brand.screen);
    void AsyncStorage.setItem(STORAGE_KEY, colorScheme);
  }, [brand.screen, colorScheme]);

  const setColorScheme = useCallback((scheme: AppColorScheme) => {
    setColorSchemeState(scheme);
  }, []);

  const toggleColorScheme = useCallback(() => {
    setColorSchemeState((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(
    () => ({
      colorScheme,
      brand,
      isDark: colorScheme === 'dark',
      toggleColorScheme,
      setColorScheme,
    }),
    [brand, colorScheme, setColorScheme, toggleColorScheme],
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
}
