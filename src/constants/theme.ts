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

// --- CLEANED & COMPLETE FONTS OBJECT ---
export const Fonts = Platform.select({
  ios: {
    sans: 'Poppins_400Regular',
    sansSemiBold: 'Poppins_600SemiBold',
    sansBold: 'Poppins_700Bold',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  android: {
    sans: 'Poppins_400Regular',
    sansSemiBold: 'Poppins_600SemiBold',
    sansBold: 'Poppins_700Bold',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'Poppins, var(--font-display)',
    sansSemiBold: 'Poppins-SemiBold, var(--font-display)',
    sansBold: 'Poppins-Bold, var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
  default: {
    sans: 'Poppins_400Regular',
    sansSemiBold: 'Poppins_600SemiBold',
    sansBold: 'Poppins_700Bold',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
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