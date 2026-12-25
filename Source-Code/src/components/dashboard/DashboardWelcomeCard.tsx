import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, StatusBadge } from '@/components';
import { APP_CONFIG } from '@/constants/appConfig';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme';

export interface DashboardWelcomeCardProps {
  onExploreServices: () => void;
  onChangeLocation: () => void;
}

export function DashboardWelcomeCard({
  onExploreServices,
  onChangeLocation,
}: DashboardWelcomeCardProps) {
  const { theme } = useTheme();
  const { t, accountMode, profile, location } = useApp();

  const greeting =
    accountMode === 'registered' && profile
      ? `Welcome back, ${profile.fullName}`
      : `Welcome to ${APP_CONFIG.name}`;

  return (
    <View
      style={[
        styles.hero,
        {
          backgroundColor: theme.colors.primary,
          borderRadius: theme.radii.xl,
          padding: theme.spacing.xxl,
          borderWidth: theme.isHighContrast ? 2 : 0,
          borderColor: theme.colors.borderStrong,
        },
        theme.shadows.lg,
      ]}
    >
      <View style={styles.badgeRow}>
        <StatusBadge
          label={
            accountMode === 'registered' && profile ? t.common.registeredLocal : t.common.guestMode
          }
          variant="guidance"
          icon="person-outline"
        />
        <StatusBadge label="Offline Ready" variant="success" icon="cloud-offline-outline" />
      </View>

      <AppText variant="h1" style={{ color: theme.colors.onPrimary }} accessibilityRole="header">
        {greeting}
      </AppText>
      <AppText variant="body" style={{ color: theme.colors.onPrimary, opacity: 0.94 }}>
        {t.home.welcome}
      </AppText>
      <AppText variant="caption" style={{ color: theme.colors.onPrimary, opacity: 0.88 }}>
        {location.localBodyName} ({location.localBodyType}) • {location.districtName},{' '}
        {location.stateName}
      </AppText>

      <View style={styles.actions}>
        <AppButton
          label="Explore Services"
          variant="secondary"
          size="sm"
          leftIcon="compass-outline"
          onPress={onExploreServices}
        />
        <AppButton
          label="Change Location"
          variant="outline"
          size="sm"
          leftIcon="location-outline"
          onPress={onChangeLocation}
          style={{
            borderColor: theme.colors.onPrimary,
            backgroundColor: 'rgba(255,255,255,0.12)',
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
});
