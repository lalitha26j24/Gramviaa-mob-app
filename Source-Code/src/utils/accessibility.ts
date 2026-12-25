import { TOUCH_TARGET_MIN } from '@/theme';

export interface PerformanceProfile {
  lowEndMode: boolean;
  animationsEnabled: boolean;
  heavyShadowsEnabled: boolean;
  initialNumToRender: number;
  maxToRenderPerBatch: number;
  windowSize: number;
  removeClippedSubviews: boolean;
  thumbnailQuality: number;
}

function parseHexChannel(hex: string, offset: number): number {
  const value = parseInt(hex.slice(offset, offset + 2), 16);
  return Number.isNaN(value) ? 0 : value / 255;
}

function toLinearChannel(srgb: number): number {
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

/**
 * Computes WCAG 2.1 relative luminance for a 6-digit hex color (#RRGGBB).
 */
export function calculateRelativeLuminance(hexColor: string): number {
  const clean = hexColor.trim().replace(/^#/, '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;

  if (full.length !== 6) {
    return 0;
  }

  const r = toLinearChannel(parseHexChannel(full, 0));
  const g = toLinearChannel(parseHexChannel(full, 2));
  const b = toLinearChannel(parseHexChannel(full, 4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Computes WCAG 2.1 contrast ratio between two hex colors (range 1..21).
 */
export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = calculateRelativeLuminance(foregroundHex);
  const l2 = calculateRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function meetsWcagAA(
  foregroundHex: string,
  backgroundHex: string,
  isLargeText = false,
): boolean {
  const ratio = getContrastRatio(foregroundHex, backgroundHex);
  return ratio >= (isLargeText ? 3.0 : 4.5);
}

export function getAccessibleTouchTarget(comfortableMode = false): number {
  return comfortableMode ? Math.max(TOUCH_TARGET_MIN, 48) : TOUCH_TARGET_MIN;
}

export function getPerformanceProfile(lowEndMode: boolean): PerformanceProfile {
  if (lowEndMode) {
    return {
      lowEndMode: true,
      animationsEnabled: false,
      heavyShadowsEnabled: false,
      initialNumToRender: 6,
      maxToRenderPerBatch: 4,
      windowSize: 5,
      removeClippedSubviews: true,
      thumbnailQuality: 0.6,
    };
  }

  return {
    lowEndMode: false,
    animationsEnabled: true,
    heavyShadowsEnabled: true,
    initialNumToRender: 10,
    maxToRenderPerBatch: 8,
    windowSize: 9,
    removeClippedSubviews: false,
    thumbnailQuality: 0.85,
  };
}
