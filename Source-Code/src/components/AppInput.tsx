import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';

export interface AppInputProps extends Omit<TextInputProps, 'style'> {
  label: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  rightIconAccessibilityLabel?: string;
  required?: boolean;
}

export function AppInput({
  label,
  helperText,
  errorText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  rightIconAccessibilityLabel,
  required = false,
  editable = true,
  ...rest
}: AppInputProps) {
  const { theme } = useTheme();
  const [focused, setFocused] = useState(false);

  const hasError = Boolean(errorText);
  const borderColor = hasError
    ? theme.colors.error
    : focused
      ? theme.colors.focusRing
      : theme.colors.borderStrong;

  return (
    <View style={styles.container}>
      <AppText variant="label" color={hasError ? 'error' : 'primary'}>
        {label}
        {required ? ' *' : ''}
      </AppText>

      <View
        style={[
          styles.fieldWrapper,
          {
            minHeight: 48,
            borderRadius: theme.radii.md,
            borderWidth: focused || hasError || theme.isHighContrast ? 2 : 1,
            borderColor,
            backgroundColor: editable ? theme.colors.surfaceElevated : theme.colors.surfaceMuted,
            paddingHorizontal: theme.spacing.md,
          },
        ]}
      >
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={20}
            color={hasError ? theme.colors.error : theme.colors.textSecondary}
          />
        ) : null}

        <TextInput
          {...rest}
          editable={editable}
          placeholderTextColor={theme.colors.textMuted}
          accessibilityLabel={rest.accessibilityLabel ?? label}
          onFocus={(event) => {
            setFocused(true);
            rest.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            rest.onBlur?.(event);
          }}
          style={[
            styles.input,
            {
              color: theme.colors.textPrimary,
              fontSize: theme.scaleFont(theme.typography.body.fontSize),
              lineHeight: theme.scaleLineHeight(theme.typography.body.lineHeight),
            },
          ]}
        />

        {rightIcon ? (
          onRightIconPress ? (
            <Pressable
              onPress={onRightIconPress}
              accessibilityRole="button"
              accessibilityLabel={rightIconAccessibilityLabel ?? 'Input action'}
              style={styles.iconButton}
              hitSlop={8}
            >
              <Ionicons name={rightIcon} size={20} color={theme.colors.textSecondary} />
            </Pressable>
          ) : (
            <Ionicons name={rightIcon} size={20} color={theme.colors.textSecondary} />
          )
        ) : null}
      </View>

      {hasError ? (
        <AppText variant="caption" color="error" accessibilityRole="alert">
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" color="muted">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  fieldWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  iconButton: {
    minWidth: TOUCH_TARGET_MIN - 12,
    minHeight: TOUCH_TARGET_MIN - 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
