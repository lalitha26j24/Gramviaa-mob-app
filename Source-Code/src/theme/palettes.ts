import { ThemeMode } from '@/theme/tokens';

export interface ThemeColors {
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  onPrimary: string;
  secondary: string;
  secondaryPressed: string;
  secondarySoft: string;
  onSecondary: string;
  accent: string;
  accentSoft: string;
  onAccent: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  success: string;
  successSoft: string;
  successText: string;
  warning: string;
  warningSoft: string;
  warningText: string;
  error: string;
  errorSoft: string;
  errorText: string;
  info: string;
  infoSoft: string;
  infoText: string;
  focusRing: string;
  shadowColor: string;
  overlay: string;
}

export const lightPalette: ThemeColors = {
  primary: '#14532D',
  primaryPressed: '#0F3F22',
  primarySoft: '#E6F4EC',
  onPrimary: '#FFFFFF',
  secondary: '#1E3A5F',
  secondaryPressed: '#152A46',
  secondarySoft: '#E8EEF5',
  onSecondary: '#FFFFFF',
  accent: '#B45309',
  accentSoft: '#FEF3C7',
  onAccent: '#FFFFFF',
  background: '#FAF8F3',
  surface: '#F2EFE8',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#EAE6DC',
  border: '#D6D0C4',
  borderStrong: '#8C8577',
  textPrimary: '#14181F',
  textSecondary: '#434F5E',
  textMuted: '#636E7E',
  textInverse: '#FFFFFF',
  success: '#15803D',
  successSoft: '#DCFCE7',
  successText: '#14532D',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  warningText: '#78350F',
  error: '#B91C1C',
  errorSoft: '#FEE2E2',
  errorText: '#7F1D1D',
  info: '#1D4ED8',
  infoSoft: '#DBEAFE',
  infoText: '#1E3A8A',
  focusRing: '#1E3A5F',
  shadowColor: '#0F172A',
  overlay: 'rgba(15, 23, 42, 0.45)',
};

export const darkPalette: ThemeColors = {
  primary: '#34D399',
  primaryPressed: '#10B981',
  primarySoft: '#0D3326',
  onPrimary: '#052E16',
  secondary: '#60A5FA',
  secondaryPressed: '#3B82F6',
  secondarySoft: '#162840',
  onSecondary: '#081C33',
  accent: '#FBBF24',
  accentSoft: '#3B2806',
  onAccent: '#231502',
  background: '#0F1419',
  surface: '#171F27',
  surfaceElevated: '#1F2933',
  surfaceMuted: '#28333F',
  border: '#334155',
  borderStrong: '#64748B',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textInverse: '#0F1419',
  success: '#4ADE80',
  successSoft: '#0F2F1C',
  successText: '#BBF7D0',
  warning: '#FBBF24',
  warningSoft: '#362608',
  warningText: '#FDE68A',
  error: '#F87171',
  errorSoft: '#3B1214',
  errorText: '#FECACA',
  info: '#60A5FA',
  infoSoft: '#102442',
  infoText: '#BFDBFE',
  focusRing: '#60A5FA',
  shadowColor: '#000000',
  overlay: 'rgba(0, 0, 0, 0.65)',
};

export const highContrastPalette: ThemeColors = {
  primary: '#0A3D1F',
  primaryPressed: '#062612',
  primarySoft: '#E2F5EA',
  onPrimary: '#FFFFFF',
  secondary: '#0B2545',
  secondaryPressed: '#061529',
  secondarySoft: '#E0EAFA',
  onSecondary: '#FFFFFF',
  accent: '#7A3E00',
  accentSoft: '#FFF3CC',
  onAccent: '#FFFFFF',
  background: '#FFFFFF',
  surface: '#F4F4F4',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#E5E5E5',
  border: '#000000',
  borderStrong: '#000000',
  textPrimary: '#000000',
  textSecondary: '#1A1A1A',
  textMuted: '#2D2D2D',
  textInverse: '#FFFFFF',
  success: '#0A4D1E',
  successSoft: '#D7F5DF',
  successText: '#052E12',
  warning: '#7A3E00',
  warningSoft: '#FFF0B8',
  warningText: '#3D1E00',
  error: '#8B0000',
  errorSoft: '#FFD6D6',
  errorText: '#4D0000',
  info: '#002B80',
  infoSoft: '#D6E4FF',
  infoText: '#001A4D',
  focusRing: '#000000',
  shadowColor: '#000000',
  overlay: 'rgba(0, 0, 0, 0.7)',
};

export const palettes: Record<ThemeMode, ThemeColors> = {
  light: lightPalette,
  dark: darkPalette,
  highContrast: highContrastPalette,
};
