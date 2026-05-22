import type { TextStyle } from 'react-native';
import { Platform } from 'react-native';

/** Dev boot label — confirms this bundle is loaded. */
export const THEME_ID = 'omniskin-pastel-light-2026-01' as const;

/** `rgba(r,g,b,a)` from `#RRGGBB` — used by PastelOrb and layered tints. */
export function rgbaFromHex(hex: string, alpha: number): string {
  const normalized = hex.replace('#', '');
  const n = Number.parseInt(normalized, 16);
  if (!Number.isFinite(n) || normalized.length !== 6) {
    return `rgba(0,0,0,${alpha})`;
  }
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function withUiFont<T extends TextStyle>(style: T): T {
  if (Platform.OS === 'android') {
    return { ...style, fontFamily: 'sans-serif' };
  }
  return style;
}

/**
 * OmniSkin — ultra-clean light canvas, soft pastels, glassy cards.
 * Prefer tokens over raw hex in features.
 */
export const colors = {
  background: '#FFFFFF',
  backgroundAlt: '#FAFAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F3F2FA',
  border: 'rgba(15, 23, 42, 0.10)',
  text: '#0F172A',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  /** Thin icons, secondary glyphs */
  icon: '#94A3B8',
  /** Links, tab tint, secondary CTAs */
  accent: '#8B7FD6',
  /** Solid fills where white label is required (primary button base tone, chat user bubble) */
  accentSolid: '#7566D4',
  accentSecondary: '#5EC8BF',
  onAccent: '#FFFFFF',
  danger: '#EF4444',
  warning: '#F59E0B',
  success: '#22C55E',
} as const;

/** Pink → lavender → baby blue → mint (CTA gradient). */
export const gradientCta = ['#F472B6', '#A78BFA', '#60A5FA', '#2DD4BF'] as [
  string,
  string,
  string,
  string,
];

/** Soft orb layers (no heavy assets). */
export const pastel = {
  pink: '#FBCFE8',
  lavender: '#DDD6FE',
  sky: '#BFDBFE',
  mint: '#CCFBF1',
} as const;

export const shadows = {
  card: {
    shadowColor: '#312E81',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  authField: {
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  softSquare: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
} as const;

/** SHS / concern scores on light cards. */
export function scoreColor(score: number): string {
  if (score >= 80) return '#22C55E';
  if (score >= 60) return '#10B981';
  if (score >= 40) return '#F59E0B';
  return '#EF4444';
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const radii = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const typography: Record<'h1' | 'h2' | 'body' | 'caption' | 'score', TextStyle> = {
  h1: withUiFont({
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36,
    letterSpacing: -0.65,
  }),
  h2: withUiFont({
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.35,
  }),
  body: withUiFont({
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: -0.1,
  }),
  caption: withUiFont({
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
    letterSpacing: -0.05,
  }),
  score: withUiFont({
    fontSize: 44,
    fontWeight: '700',
    lineHeight: 52,
    letterSpacing: -1,
  }),
};
