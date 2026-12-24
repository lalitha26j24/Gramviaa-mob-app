import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme';

export interface LoadingScreenProps {
  message?: string;
  subtext?: string;
  inline?: boolean;
}

export function LoadingScreen({
  message = 'Loading information...',
  subtext,
  inline = false,
}: LoadingScreenProps) {
  const { theme } = useTheme();

  return (
    <View
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        inline ? styles.inline : styles.fullScreen,
        {
          backgroundColor: inline ? theme.colors.surface : theme.colors.background,
          borderRadius: inline ? theme.radii.md : 0,
          padding: theme.spacing.xxl,
        },
      ]}
    >
      <ActivityIndicator
        size="large"
        color={theme.colors.primary}
        accessibilityRole="progressbar"
        accessibilityLabel={message}
      />
      <AppText variant="bodyStrong" color="primary" align="center">
        {message}
      </AppText>
      {subtext ? (
        <AppText variant="caption" color="secondary" align="center">
          {subtext}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  fullScreen: {
    flex: 1,
  },
  inline: {
    width: '100%',
  },
});
