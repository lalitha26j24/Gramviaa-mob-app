import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppButton, IconName } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

export interface ErrorStateProps {
  title?: string;
  description: string;
  icon?: IconName;
  retryLabel?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Unable to load this information',
  description,
  icon = 'alert-circle-outline',
  retryLabel = 'Try Again',
  onRetry,
}: ErrorStateProps) {
  const { theme } = useTheme();

  return (
    <View
      accessible
      accessibilityRole="alert"
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.errorSoft,
          borderColor: theme.colors.error,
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
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.error,
            borderWidth: theme.isHighContrast ? 2 : 1,
          },
        ]}
      >
        <Ionicons name={icon} size={28} color={theme.colors.error} />
      </View>
      <AppText variant="h3" color="error" align="center">
        {title}
      </AppText>
      <AppText variant="body" color="error" align="center">
        {description}
      </AppText>
      {onRetry ? (
        <AppButton
          label={retryLabel}
          onPress={onRetry}
          variant="danger"
          size="sm"
          leftIcon="refresh"
        />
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
