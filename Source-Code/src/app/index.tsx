import { StyleSheet, Text, View } from 'react-native';

import { InfoCard } from '@/components/InfoCard';
import { ScreenContainer } from '@/components/ScreenContainer';
import { APP_CONFIG, CORE_PILLARS } from '@/constants/appConfig';
import { theme } from '@/theme';
import { getSourceTypeLabel } from '@/utils';

export default function HomeScreen() {
  return (
    <ScreenContainer>
      <View style={styles.hero}>
        <Text style={styles.badge}>{APP_CONFIG.initialRegion}</Text>
        <Text style={styles.appName} accessibilityRole="header">
          {APP_CONFIG.name}
        </Text>
        <Text style={styles.tagline}>{APP_CONFIG.tagline}</Text>
      </View>

      <View style={styles.noticeBox} accessible accessibilityRole="text">
        <Text style={styles.noticeLabel}>{getSourceTypeLabel('guidance')}</Text>
        <Text style={styles.noticeText}>{APP_CONFIG.positioningNotice}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle} accessibilityRole="header">
          Citizen Guidance Areas
        </Text>
        <View style={styles.cardList}>
          {CORE_PILLARS.map((pillar) => (
            <InfoCard key={pillar.id} title={pillar.title} description={pillar.description} />
          ))}
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Phase {APP_CONFIG.phase} Baseline • v{APP_CONFIG.version}
        </Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  badge: {
    ...theme.typography.caption,
    color: theme.colors.accentSoft,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  appName: {
    ...theme.typography.heroTitle,
    color: theme.colors.textOnPrimary,
  },
  tagline: {
    ...theme.typography.body,
    color: theme.colors.primarySoft,
  },
  noticeBox: {
    backgroundColor: theme.colors.infoBackground,
    borderColor: theme.colors.infoBorder,
    borderWidth: 1,
    borderRadius: theme.radii.md,
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  noticeLabel: {
    ...theme.typography.caption,
    color: theme.colors.infoText,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  noticeText: {
    ...theme.typography.body,
    color: theme.colors.infoText,
  },
  section: {
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textPrimary,
  },
  cardList: {
    gap: theme.spacing.sm,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
  },
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
});
