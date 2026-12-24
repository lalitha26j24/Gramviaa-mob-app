import { Platform, ViewStyle } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'highContrast';

export type TextScaleOption = 'small' | 'medium' | 'large' | 'extraLarge';

export const TEXT_SCALE_MULTIPLIERS: Record<TextScaleOption, number> = {
  small: 0.9,
  medium: 1.0,
  large: 1.15,
  extraLarge: 1.3,
};

export const TEXT_SCALE_LABELS: Record<TextScaleOption, string> = {
  small: 'Small',
  medium: 'Default',
  large: 'Large',
  extraLarge: 'Extra Large',
};

export const THEME_MODE_LABELS: Record<ThemeMode, string> = {
  light: 'Light',
  dark: 'Dark',
  highContrast: 'High Contrast',
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
} as const;

export const fontWeights = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const baseTypography = {
  display: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: fontWeights.extrabold,
    letterSpacing: -0.5,
  },
  h1: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: 17,
    lineHeight: 23,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: fontWeights.regular,
    letterSpacing: 0,
  },
  bodyStrong: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0,
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.1,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.2,
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: fontWeights.bold,
    letterSpacing: 0.8,
  },
} as const;

export type TypographyVariant = keyof typeof baseTypography;

export function createShadow(
  elevation: number,
  shadowColor: string,
  opacity: number,
  radius: number,
  offsetY: number,
): ViewStyle {
  if (Platform.OS === 'android') {
    return { elevation };
  }
  return {
    shadowColor,
    shadowOffset: { width: 0, height: offsetY },
    shadowOpacity: opacity,
    shadowRadius: radius,
  };
}

export const TOUCH_TARGET_MIN = 44;
