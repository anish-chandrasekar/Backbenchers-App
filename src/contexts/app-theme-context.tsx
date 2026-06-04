import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SystemUI from 'expo-system-ui';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Animated, StyleSheet, useColorScheme as useSystemColorScheme } from 'react-native';

import { BrandDark, BrandLight, type BrandPalette } from '@/constants/brand';

const STORAGE_KEY = '@backbenchers/color-scheme';
const ANIMATION_DURATION = 600; // ms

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

  // Tracks the *previous* palette so we can animate FROM it
  const [prevBrand, setPrevBrand] = useState<BrandPalette>(
    systemScheme === 'dark' ? BrandDark : BrandLight,
  );

  // 0 = previous palette fully visible, 1 = new palette fully visible
  const animValue = useRef(new Animated.Value(1)).current;
  const isAnimating = useRef(false);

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

  // Animate whenever `brand` changes (i.e. after colorScheme flips)
  const prevBrandRef = useRef(prevBrand);
  useEffect(() => {
    if (isAnimating.current) return;
    if (prevBrandRef.current === brand) return;

    isAnimating.current = true;
    // Reset to 0 so the overlay (previous palette) is fully opaque
    animValue.setValue(0);

    Animated.timing(animValue, {
      toValue: 1,
      duration: ANIMATION_DURATION,
      useNativeDriver: false, // backgroundColor cannot use native driver
    }).start(({ finished }) => {
      if (finished) {
        setPrevBrand(brand);
        prevBrandRef.current = brand;
        isAnimating.current = false;
      }
    });
  }, [brand, animValue]);

  const applyColorScheme = useCallback((scheme: AppColorScheme) => {
    setPrevBrand(prevBrandRef.current);
    setColorSchemeState(scheme);
  }, []);

  const setColorScheme = useCallback(
    (scheme: AppColorScheme) => {
      applyColorScheme(scheme);
    },
    [applyColorScheme],
  );

  const toggleColorScheme = useCallback(() => {
    setColorSchemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      setPrevBrand(current === 'dark' ? BrandDark : BrandLight);
      return next;
    });
  }, []);

  // Interpolate the overlay background from the OLD palette's screen color → transparent
  const overlayBg = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [prevBrand.screen, 'transparent'],
  });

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

  return (
    <AppThemeContext.Provider value={value}>
      {children}
      {/* Overlay fades out the old theme colour on top of the freshly-rendered children */}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: overlayBg }]}
      />
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
}