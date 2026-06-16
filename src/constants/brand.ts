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
  screen: '#F2F0FA',

  // Purple — richer, more saturated, feels electric not pastel
  purple: '#6D28D9',
  purpleDark: '#4C1D95',
  purpleDeep: '#3B0764',
  purpleLight: '#E5D9FB',
  purpleSoft: '#F3EEFF',
  purpleMuted: '#9B6EF3',

  /** Magenta — primary CTAs, name highlights, active accents */
  // Hotter pink, not dusty rose
  magenta: '#DB1A6A',
  magentaDark: '#9D0E4A',
  magentaLight: '#FAD6E8',
  magentaSoft: '#FEF0F6',
  magentaMuted: '#F063A4',

  // Surfaces — warm white with a faint violet tint so whites feel on-brand
  white: '#FFFFFF',
  gray50: '#F2F0FA',
  gray100: '#EAE8F5',
  gray200: '#D6D2EC',
  gray400: '#8B87A8',
  gray600: '#4A4568',
  gray900: '#0F0D1E',  // near-black with a purple undertone
} as const;

export const BrandDark = {
  screen: '#0A0812',

  // Purple — bright enough to pop on dark without washing out
  purple: '#B07EFF',
  purpleDark: '#9B5EF5',
  purpleDeep: '#7C3AED',
  purpleLight: '#2A1F4A',
  purpleSoft: '#180F35',
  purpleMuted: '#D0AFFF',

  // Magenta — stays hot, not faded
  magenta: '#FF4D9E',
  magentaDark: '#E0287A',
  magentaLight: '#3A102A',
  magentaSoft: '#240A1A',
  magentaMuted: '#FF85BE',

  /** Elevated surfaces — deep purple-tinted blacks, not grey */
  white: '#16112A',   // card surface
  gray50: '#0D0A1C',  // page background
  gray100: '#211840',  // subtle raised surface
  gray200: '#312558',  // borders, dividers
  gray400: '#8A82B0',  // placeholder, disabled
  gray600: '#C5BEED',  // secondary text
  gray900: '#F0ECFF',  // primary text — warm white with purple tint
} as const;

export type BrandPalette = typeof BrandLight | typeof BrandDark;

/** Default export for static gradient-only usage */
export const Brand = BrandLight;
