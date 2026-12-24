import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

export type InfoCalloutVariant = 'info' | 'official' | 'guidance' | 'warning' | 'error' | 'success';

export interface InfoCalloutProps {
  title: string;
  message: string;
  variant?: InfoCalloutVariant;
  icon?: IconName;
  sourceLabel?: string;
  lastVerifiedDate?: string;
}

export function InfoCallout({
  title,
  message,
  variant = 'info',
  icon,
  sourceLabel,
  lastVerifiedDate,
}: InfoCalloutProps) {
  const { theme } = useTheme();

  const variantConfig: Record<
    InfoCalloutVariant,
    { bg: string; border: string; fg: string; defaultIcon: IconName }
  > = {
    info: {
      bg: theme.colors.infoSoft,
      border: theme.colors.info,
      fg: theme.colors.infoText,
      defaultIcon: 'information-circle',
    },
    official: {
      bg: theme.colors.primarySoft,
      border: theme.colors.primary,
      fg: theme.colors.primary,
      defaultIcon: 'shield-checkmark',
    },
    guidance: {
      bg: theme.colors.secondarySoft,
      border: theme.colors.secondary,
      fg: theme.colors.secondary,
      defaultIcon: 'compass',
    },
    warning: {
      bg: theme.colors.warningSoft,
      border: theme.colors.warning,
      fg: theme.colors.warningText,
      defaultIcon: 'warning',
    },
    error: {
      bg: theme.colors.errorSoft,
      border: theme.colors.error,
      fg: theme.colors.errorText,
      defaultIcon: 'alert-circle',
    },
    success: {
      bg: theme.colors.successSoft,
      border: theme.colors.success,
      fg: theme.colors.successText,
      defaultIcon: 'checkmark-circle',
    },
  };

  const config = variantConfig[variant];

  return (
    <View
      accessible
      accessibilityRole="text"
      style={[
        styles.container,
        {
          backgroundColor: config.bg,
          borderColor: config.border,
          borderLeftWidth: 4,
          borderWidth: theme.borderWidth,
          borderRadius: theme.radii.md,
          padding: theme.spacing.md,
        },
      ]}
    >
      <Ionicons name={icon ?? config.defaultIcon} size={22} color={config.fg} style={styles.icon} />
      <View style={styles.content}>
        <AppText variant="label" style={{ color: config.fg }}>
          {title}
        </AppText>
        <AppText variant="body" style={{ color: config.fg }}>
          {message}
        </AppText>
        {sourceLabel || lastVerifiedDate ? (
          <AppText variant="caption" style={{ color: config.fg, opacity: 0.9 }}>
            {[
              sourceLabel ? `Source: ${sourceLabel}` : null,
              lastVerifiedDate ? `Verified: ${lastVerifiedDate}` : null,
            ]
              .filter(Boolean)
              .join(' • ')}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  icon: {
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 4,
  },
});
