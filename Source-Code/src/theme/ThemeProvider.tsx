import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme, ViewStyle } from 'react-native';

import { palettes, ThemeColors } from '@/theme/palettes';
import {
  baseTypography,
  createShadow,
  radii,
  spacing,
  TEXT_SCALE_MULTIPLIERS,
  TextScaleOption,
  ThemeMode,
} from '@/theme/tokens';

export interface AppTheme {
  mode: ThemeMode;
  isDark: boolean;
  isHighContrast: boolean;
  borderWidth: number;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof baseTypography;
  textScaleOption: TextScaleOption;
  textScale: number;
  scaleFont: (fontSize: number) => number;
  scaleLineHeight: (lineHeight: number) => number;
  shadows: {
    sm: ViewStyle;
    md: ViewStyle;
    lg: ViewStyle;
  };
}

interface ThemeContextValue {
  theme: AppTheme;
  mode: ThemeMode;
  textScaleOption: TextScaleOption;
  setMode: (mode: ThemeMode) => void;
  setTextScaleOption: (option: TextScaleOption) => void;
}

export function buildTheme(mode: ThemeMode, textScaleOption: TextScaleOption): AppTheme {
  const colors = palettes[mode];
  const isDark = mode === 'dark';
  const isHighContrast = mode === 'highContrast';
  const textScale = TEXT_SCALE_MULTIPLIERS[textScaleOption];

  return {
    mode,
    isDark,
    isHighContrast,
    borderWidth: isHighContrast ? 2 : 1,
    colors,
    spacing,
    radii,
    typography: baseTypography,
    textScaleOption,
    textScale,
    scaleFont: (fontSize: number) => Math.round(fontSize * textScale),
    scaleLineHeight: (lineHeight: number) => Math.round(lineHeight * textScale),
    shadows: isHighContrast
      ? { sm: {}, md: {}, lg: {} }
      : {
          sm: createShadow(1, colors.shadowColor, isDark ? 0.28 : 0.06, 4, 1),
          md: createShadow(3, colors.shadowColor, isDark ? 0.36 : 0.09, 8, 3),
          lg: createShadow(6, colors.shadowColor, isDark ? 0.45 : 0.14, 16, 6),
        },
  };
}

const defaultTheme = buildTheme('light', 'medium');

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  mode: 'light',
  textScaleOption: 'medium',
  setMode: () => undefined,
  setTextScaleOption: () => undefined,
});

interface ThemeProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
  initialTextScale?: TextScaleOption;
}

export function ThemeProvider({
  children,
  initialMode,
  initialTextScale = 'medium',
}: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const resolvedInitialMode: ThemeMode =
    initialMode ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const [mode, setMode] = useState<ThemeMode>(resolvedInitialMode);
  const [textScaleOption, setTextScaleOption] = useState<TextScaleOption>(initialTextScale);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: buildTheme(mode, textScaleOption),
      mode,
      textScaleOption,
      setMode,
      setTextScaleOption,
    }),
    [mode, textScaleOption],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
