import { Image, ImageStyle, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

const LOGO_SOURCE = require('@/assets/gramvia-logo.png');

export interface GramviaLogoProps {
  size?: number;
  style?: ImageStyle;
}

export function GramviaLogo({ size = 44, style }: GramviaLogoProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.25),
          borderColor: theme.isHighContrast ? theme.colors.borderStrong : theme.colors.border,
          borderWidth: theme.isHighContrast ? 2 : 1,
        },
      ]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Gramvia logo"
    >
      <Image
        source={LOGO_SOURCE}
        style={[{ width: size - 4, height: size - 4 }, style]}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#FAF8F3',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
