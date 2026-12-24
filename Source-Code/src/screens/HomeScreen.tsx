import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  GramviaLogo,
  InfoCallout,
  InfoCard,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { APP_CONFIG } from '@/constants/appConfig';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { useResponsive } from '@/hooks/useResponsive';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme';

export function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { gridColumns } = useResponsive();
  const { t, location, accountMode, profile, issueDrafts } = useApp();

  const header = (
    <AppHeader
      title={APP_CONFIG.name}
      subtitle={`${location.localBodyName}, ${location.districtName}`}
      leading={<GramviaLogo size={38} />}
      rightIcon="person-circle-outline"
      rightAccessibilityLabel="Open Profile and Settings"
      onRightPress={() => router.push('/profile')}
    />
  );

  const quickActions = [
    {
      id: 'services',
      title: `${t.nav.services} (${PANCHAYAT_KNOWLEDGE_BASE.length})`,
      description: t.home.servicesCardDesc,
      icon: 'documents-outline' as const,
      route: '/services' as const,
    },
    {
      id: 'assistant',
      title: 'AI Assistant',
      description: t.home.assistantCardDesc,
      icon: 'chatbubbles-outline' as const,
      route: '/assistant' as const,
    },
    {
      id: 'report',
      title: 'Report Issues',
      description: t.home.reportCardDesc,
      icon: 'megaphone-outline' as const,
      route: '/report' as const,
    },
    {
      id: 'activity',
      title: `My Activity (${issueDrafts.length})`,
      description: t.home.activityCardDesc,
      icon: 'time-outline' as const,
      route: '/activity' as const,
    },
  ];

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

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
            label={accountMode === 'registered' && profile ? profile.fullName : t.common.guestMode}
            variant="guidance"
            icon="person-outline"
          />
          <StatusBadge label="Offline Ready" variant="success" icon="cloud-offline-outline" />
        </View>
        <AppText
          variant="display"
          style={{ color: theme.colors.onPrimary }}
          accessibilityRole="header"
        >
          {APP_CONFIG.name}
        </AppText>
        <AppText variant="body" style={{ color: theme.colors.onPrimary, opacity: 0.94 }}>
          {t.home.welcome}
        </AppText>
        <View style={styles.heroActions}>
          <AppButton
            label="Explore Services"
            variant="secondary"
            leftIcon="compass-outline"
            onPress={() => router.push('/services')}
          />
        </View>
      </View>

      <AppCard variant="outlined" onPress={() => router.push('/profile')}>
        <AppText variant="overline" color="muted" uppercase>
          {t.home.yourLocation}
        </AppText>
        <AppText variant="h3" color="brand">
          {location.localBodyName} ({location.localBodyType})
        </AppText>
        <AppText variant="caption" color="secondary">
          {location.districtName}, {location.stateName} • Tap to change
        </AppText>
      </AppCard>

      <InfoCallout
        variant="guidance"
        title="General Guidance"
        message={t.common.officialPortalNote}
      />

      <SectionHeader title={t.home.quickAccess} />
      <View style={[styles.grid, gridColumns > 1 ? styles.gridRow : undefined]}>
        {quickActions.map((item) => (
          <View key={item.id} style={gridColumns > 1 ? styles.gridItemWide : styles.gridItemFull}>
            <InfoCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              onPress={() => router.push(item.route)}
            />
          </View>
        ))}
      </View>
    </ScreenContainer>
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
  heroActions: {
    marginTop: 6,
  },
  grid: {
    gap: 12,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItemFull: {
    width: '100%',
  },
  gridItemWide: {
    width: '48%',
  },
});
