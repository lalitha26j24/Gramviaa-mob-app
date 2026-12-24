import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppButton, IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: IconName;
  actionLabel?: string;
  onActionPress?: () => void;
}

export function EmptyState({
  title,
  description,
  icon = 'folder-open-outline',
  actionLabel,
  onActionPress,
}: EmptyStateProps) {
  const { theme } = useTheme();

  return (
    <View
      accessible
      accessibilityRole="summary"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderWidth: theme.borderWidth,
          borderRadius: theme.radii.lg,
          padding: theme.spacing.xxl,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          {
            backgroundColor: theme.colors.primarySoft,
            borderColor: theme.colors.primary,
            borderWidth: theme.isHighContrast ? 2 : 0,
          },
        ]}
      >
        <Ionicons name={icon} size={28} color={theme.colors.primary} />
      </View>
      <AppText variant="h3" color="primary" align="center">
        {title}
      </AppText>
      <AppText variant="body" color="secondary" align="center">
        {description}
      </AppText>
      {actionLabel && onActionPress ? (
        <AppButton label={actionLabel} onPress={onActionPress} variant="outline" size="sm" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
});
