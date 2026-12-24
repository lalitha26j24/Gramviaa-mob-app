export const colors = {
  primary: '#14532D',
  primaryLight: '#166534',
  primarySoft: '#ECFDF3',
  accent: '#B45309',
  accentSoft: '#FEF3C7',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#CBD5E1',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textOnPrimary: '#FFFFFF',
  infoBackground: '#EFF6FF',
  infoBorder: '#BFDBFE',
  infoText: '#1E3A8A',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  heroTitle: {
    fontSize: 32,
    fontWeight: '800' as const,
    lineHeight: 38,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    lineHeight: 24,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
} as const;

export const theme = {
  colors,
  spacing,
  radii,
  typography,
} as const;
