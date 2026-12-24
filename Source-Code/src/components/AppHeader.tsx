import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightAccessibilityLabel?: string;
  leading?: React.ReactNode;
}

export function AppHeader({
  title,
  subtitle,
  onBackPress,
  rightIcon,
  onRightPress,
  rightAccessibilityLabel,
  leading,
}: AppHeaderProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderBottomColor: theme.colors.border,
          borderBottomWidth: theme.borderWidth,
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
        },
        theme.shadows.sm,
      ]}
    >
      <View style={styles.leftRow}>
        {onBackPress ? (
          <Pressable
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={[styles.iconButton, { borderRadius: theme.radii.pill }]}
            hitSlop={8}
          >
            <Ionicons name="arrow-back" size={22} color={theme.colors.primary} />
          </Pressable>
        ) : null}
        {leading}
        <View style={styles.titleBlock}>
          <AppText variant="h2" color="primary" accessibilityRole="header" numberOfLines={1}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="caption" color="secondary" numberOfLines={1}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
      </View>

      {rightIcon && onRightPress ? (
        <Pressable
          onPress={onRightPress}
          accessibilityRole="button"
          accessibilityLabel={rightAccessibilityLabel ?? 'Header action'}
          style={[
            styles.iconButton,
            {
              borderRadius: theme.radii.pill,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderWidth: theme.isHighContrast ? 2 : 0,
            },
          ]}
          hitSlop={6}
        >
          <Ionicons name={rightIcon} size={20} color={theme.colors.primary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  leftRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  iconButton: {
    minWidth: TOUCH_TARGET_MIN,
    minHeight: TOUCH_TARGET_MIN,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
