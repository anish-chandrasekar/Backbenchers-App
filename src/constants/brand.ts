/**
 * Backy-style theme: deep purple → magenta gradients, magenta CTAs (no red/coral).
 * Reference: horizontal gradients #4B0082 → #D81B60, accent ~#E91E63 / #D81B60
 */

export const BrandGradients = {
  /** Promo / wallet hero — left purple → right magenta */
  hero: ['#4B0082', '#7C3AED', '#D81B60'],
  card: ['#5B21B6', '#9333EA', '#E91E63'],
  banner: ['#4C1D95', '#C026D3', '#D81B60'],
  invite: ['#4B0082', '#9D174D', '#D81B60'],
  wallet: ['#4B0082', '#6D28D9', '#7C3AED'],
  soft: ['#EDE9FE', '#F5F0FF'],
} as const;

export type BrandGradientKey = keyof typeof BrandGradients;

/** Horizontal gradient (matches Backy banners) */
export const BrandGradientLayout: Record<
  BrandGradientKey,
  { start: { x: number; y: number }; end: { x: number; y: number } }
> = {
  hero: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
  card: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
  banner: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
  invite: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 } },
  wallet: { start: { x: 0, y: 0 }, end: { x: 1, y: 1 } },
  soft: { start: { x: 0, y: 0 }, end: { x: 0, y: 1 } },
};

export const BrandLight = {
  screen: '#F5F5F7',

  purple: '#7C3AED',
  purpleDark: '#5B21B6',
  purpleDeep: '#4B0082',
  purpleLight: '#EDE9FE',
  purpleSoft: '#F5F0FF',
  purpleMuted: '#A78BFA',

  /** Magenta — primary CTAs, name highlights, active accents */
  magenta: '#E91E63',
  magentaDark: '#BE185D',
  magentaLight: '#FCE7F3',
  magentaSoft: '#FDF2F8',
  magentaMuted: '#F472B6',

  white: '#FFFFFF',
  gray50: '#F5F5F7',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray400: '#9CA3AF',
  gray600: '#4B5563',
  gray900: '#111827',
} as const;

export const BrandDark = {
  screen: '#0E0E14',

  purple: '#A78BFA',
  purpleDark: '#8B5CF6',
  purpleDeep: '#6D28D9',
  purpleLight: '#2E2444',
  purpleSoft: '#1A1630',
  purpleMuted: '#C4B5FD',

  magenta: '#F472B6',
  magentaDark: '#EC4899',
  magentaLight: '#2D1A28',
  magentaSoft: '#1F1218',
  magentaMuted: '#F9A8D4',

  /** Elevated surfaces (cards, inputs) */
  white: '#1C1C26',
  gray50: '#14141A',
  gray100: '#252532',
  gray200: '#353545',
  gray400: '#9CA3AF',
  gray600: '#D1D5DB',
  gray900: '#F9FAFB',
} as const;

export type BrandPalette = typeof BrandLight | typeof BrandDark;

/** Default export for static gradient-only usage */
export const Brand = BrandLight;
