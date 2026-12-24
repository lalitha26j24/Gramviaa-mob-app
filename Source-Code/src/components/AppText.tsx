import { Text, TextProps, TextStyle } from 'react-native';

import { TypographyVariant, useTheme } from '@/theme';

export type TextColorToken =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'inverse'
  | 'brand'
  | 'brandSecondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: TextColorToken;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  uppercase?: boolean;
}

export function AppText({
  variant = 'body',
  color = 'primary',
  align,
  weight,
  uppercase = false,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { theme } = useTheme();
  const base = theme.typography[variant];

  const colorMap: Record<TextColorToken, string> = {
    primary: theme.colors.textPrimary,
    secondary: theme.colors.textSecondary,
    muted: theme.colors.textMuted,
    inverse: theme.colors.textInverse,
    brand: theme.colors.primary,
    brandSecondary: theme.colors.secondary,
    success: theme.colors.successText,
    warning: theme.colors.warningText,
    error: theme.colors.errorText,
    info: theme.colors.infoText,
  };

  const resolvedStyle: TextStyle = {
    fontSize: theme.scaleFont(base.fontSize),
    lineHeight: theme.scaleLineHeight(base.lineHeight),
    fontWeight: weight ?? base.fontWeight,
    letterSpacing: base.letterSpacing,
    color: colorMap[color],
    textAlign: align,
    textTransform: uppercase ? 'uppercase' : undefined,
  };

  return (
    <Text style={[resolvedStyle, style]} allowFontScaling {...rest}>
      {children}
    </Text>
  );
}
