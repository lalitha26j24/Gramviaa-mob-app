import React from 'react';
import { Pressable, View, ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

export type AppCardVariant = 'elevated' | 'outlined' | 'filled';

export interface AppCardProps {
  children: React.ReactNode;
  variant?: AppCardVariant;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
  style?: ViewStyle;
}

export function AppCard({
  children,
  variant = 'elevated',
  onPress,
  accessibilityLabel,
  accessibilityHint,
  testID,
  style,
}: AppCardProps) {
  const { theme } = useTheme();

  const cardStyle: ViewStyle = {
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    backgroundColor: variant === 'filled' ? theme.colors.surface : theme.colors.surfaceElevated,
    borderWidth: variant === 'elevated' && !theme.isHighContrast ? 1 : theme.borderWidth,
    borderColor: theme.isHighContrast
      ? theme.colors.borderStrong
      : variant === 'outlined'
        ? theme.colors.border
        : theme.isDark
          ? theme.colors.border
          : theme.colors.surfaceMuted,
    ...(variant === 'elevated' ? theme.shadows.md : {}),
  };

  if (onPress) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        style={({ pressed }) => [
          cardStyle,
          pressed ? { opacity: 0.9, transform: [{ scale: 0.99 }] } : undefined,
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View testID={testID} style={[cardStyle, style]} accessibilityLabel={accessibilityLabel}>
      {children}
    </View>
  );
}
