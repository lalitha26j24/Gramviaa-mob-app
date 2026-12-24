import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type AppButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type AppButtonSize = 'sm' | 'md' | 'lg';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  leftIcon?: IconName;
  rightIcon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityHint?: string;
  testID?: string;
  style?: ViewStyle;
}

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading = false,
  disabled = false,
  fullWidth = false,
  accessibilityHint,
  testID,
  style,
}: AppButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;

  const sizeConfig = {
    sm: { minHeight: TOUCH_TARGET_MIN, paddingHorizontal: 14, paddingVertical: 8, iconSize: 16 },
    md: { minHeight: 48, paddingHorizontal: 18, paddingVertical: 12, iconSize: 18 },
    lg: { minHeight: 54, paddingHorizontal: 22, paddingVertical: 14, iconSize: 20 },
  }[size];

  const getColors = (pressed: boolean) => {
    switch (variant) {
      case 'secondary':
        return {
          bg: pressed ? theme.colors.secondaryPressed : theme.colors.secondary,
          border: theme.colors.secondary,
          fg: theme.colors.onSecondary,
        };
      case 'outline':
        return {
          bg: pressed ? theme.colors.primarySoft : 'transparent',
          border: theme.colors.primary,
          fg: theme.colors.primary,
        };
      case 'ghost':
        return {
          bg: pressed ? theme.colors.surfaceMuted : 'transparent',
          border: 'transparent',
          fg: theme.colors.primary,
        };
      case 'danger':
        return {
          bg: pressed ? theme.colors.errorText : theme.colors.error,
          border: theme.colors.error,
          fg: theme.colors.textInverse,
        };
      case 'primary':
      default:
        return {
          bg: pressed ? theme.colors.primaryPressed : theme.colors.primary,
          border: theme.colors.primary,
          fg: theme.colors.onPrimary,
        };
    }
  };

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => {
        const palette = getColors(pressed);
        return [
          styles.base,
          {
            minHeight: sizeConfig.minHeight,
            paddingHorizontal: sizeConfig.paddingHorizontal,
            paddingVertical: sizeConfig.paddingVertical,
            borderRadius: theme.radii.md,
            backgroundColor: palette.bg,
            borderColor: palette.border,
            borderWidth: variant === 'ghost' ? 0 : theme.borderWidth,
            opacity: isDisabled ? 0.55 : 1,
            alignSelf: fullWidth ? 'stretch' : 'flex-start',
          },
          variant === 'primary' || variant === 'secondary' || variant === 'danger'
            ? theme.shadows.sm
            : undefined,
          style,
        ];
      }}
    >
      {({ pressed }) => {
        const palette = getColors(pressed);
        return loading ? (
          <ActivityIndicator size="small" color={palette.fg} accessibilityLabel="Loading" />
        ) : (
          <>
            {leftIcon ? (
              <Ionicons name={leftIcon} size={sizeConfig.iconSize} color={palette.fg} />
            ) : null}
            <AppText variant="label" style={{ color: palette.fg }}>
              {label}
            </AppText>
            {rightIcon ? (
              <Ionicons name={rightIcon} size={sizeConfig.iconSize} color={palette.fg} />
            ) : null}
          </>
        );
      }}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
