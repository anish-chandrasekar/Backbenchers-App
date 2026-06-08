/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#111827',
    background: '#F5F5F7',
    backgroundElement: '#EDE9FE',
    backgroundSelected: '#DDD6FE',
    textSecondary: '#6B7280',
    primary: '#E91E63',
  },
  dark: {
    text: '#F9FAFB',
    background: '#0E0E14',
    backgroundElement: '#2E2444',
    backgroundSelected: '#4C1D95',
    textSecondary: '#9CA3AF',
    primary: '#F472B6',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Matches native iOS tab bar content height (safe area added separately in screens). */
export const TabBarHeight = 49;

export const BottomTabInset = Platform.select({ ios: 50, android: TabBarHeight + 20 }) ?? 0;
export const MaxContentWidth = 800;
