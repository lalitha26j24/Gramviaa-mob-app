import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

export type StatusBadgeVariant =
  'success' | 'warning' | 'error' | 'info' | 'official' | 'guidance' | 'neutral';

export interface StatusBadgeProps {
  label: string;
  variant?: StatusBadgeVariant;
  icon?: IconName;
}

export function StatusBadge({ label, variant = 'neutral', icon }: StatusBadgeProps) {
  const { theme } = useTheme();

  const variantStyles: Record<
    StatusBadgeVariant,
    { bg: string; fg: string; border: string; defaultIcon: IconName }
  > = {
    success: {
      bg: theme.colors.successSoft,
      fg: theme.colors.successText,
      border: theme.colors.success,
      defaultIcon: 'checkmark-circle',
    },
    warning: {
      bg: theme.colors.warningSoft,
      fg: theme.colors.warningText,
      border: theme.colors.warning,
      defaultIcon: 'alert-circle',
    },
    error: {
      bg: theme.colors.errorSoft,
      fg: theme.colors.errorText,
      border: theme.colors.error,
      defaultIcon: 'close-circle',
    },
    info: {
      bg: theme.colors.infoSoft,
      fg: theme.colors.infoText,
      border: theme.colors.info,
      defaultIcon: 'information-circle',
    },
    official: {
      bg: theme.colors.primarySoft,
      fg: theme.colors.primary,
      border: theme.colors.primary,
      defaultIcon: 'shield-checkmark',
    },
    guidance: {
      bg: theme.colors.secondarySoft,
      fg: theme.colors.secondary,
      border: theme.colors.secondary,
      defaultIcon: 'compass',
    },
    neutral: {
      bg: theme.colors.surfaceMuted,
      fg: theme.colors.textSecondary,
      border: theme.colors.borderStrong,
      defaultIcon: 'ellipse',
    },
  };

  const palette = variantStyles[variant];
  const resolvedIcon = icon ?? palette.defaultIcon;

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={label}
      style={[
        styles.badge,
        {
          backgroundColor: palette.bg,
          borderColor: theme.isHighContrast ? palette.border : `${palette.border}55`,
          borderWidth: theme.borderWidth,
          borderRadius: theme.radii.pill,
        },
      ]}
    >
      <Ionicons name={resolvedIcon} size={14} color={palette.fg} />
      <AppText variant="caption" style={{ color: palette.fg, fontWeight: '700' }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
