import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  BottomNavigation,
  BottomNavItem,
  EmptyState,
  ErrorState,
  GramviaLogo,
  InfoCallout,
  InfoCard,
  LoadingScreen,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { APP_CONFIG, CORE_PILLARS } from '@/constants/appConfig';
import { useResponsive } from '@/hooks/useResponsive';
import {
  TEXT_SCALE_LABELS,
  TEXT_SCALE_MULTIPLIERS,
  TextScaleOption,
  THEME_MODE_LABELS,
  ThemeMode,
  useTheme,
} from '@/theme';
import { getSourceTypeLabel } from '@/utils';

type TabKey = 'home' | 'appearance';

const NAV_ITEMS: BottomNavItem[] = [
  { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
  {
    key: 'appearance',
    label: 'Design & Access',
    icon: 'color-palette-outline',
    activeIcon: 'color-palette',
  },
];

const THEME_OPTIONS: ThemeMode[] = ['light', 'dark', 'highContrast'];
const TEXT_SCALE_OPTIONS: TextScaleOption[] = ['small', 'medium', 'large', 'extraLarge'];

export default function HomeScreen() {
  const { theme, mode, setMode, textScaleOption, setTextScaleOption } = useTheme();
  const { gridColumns } = useResponsive();
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [sampleQuery, setSampleQuery] = useState('');
  const [previewState, setPreviewState] = useState<'none' | 'loading' | 'empty' | 'error'>('none');

  const header = (
    <AppHeader
      title={APP_CONFIG.name}
      subtitle={APP_CONFIG.initialRegion}
      leading={<GramviaLogo size={40} />}
      rightIcon="color-palette-outline"
      rightAccessibilityLabel="Open Design and Accessibility settings"
      onRightPress={() => setActiveTab('appearance')}
    />
  );

  const footer = (
    <BottomNavigation
      items={NAV_ITEMS}
      activeKey={activeTab}
      onSelect={(key) => setActiveTab(key as TabKey)}
    />
  );

  return (
    <ScreenContainer header={header} footer={footer}>
      {activeTab === 'home' ? (
        <>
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
            <View style={styles.heroTop}>
              <StatusBadge label={APP_CONFIG.initialRegion} variant="guidance" icon="location" />
            </View>
            <AppText
              variant="display"
              style={{ color: theme.colors.onPrimary }}
              accessibilityRole="header"
            >
              {APP_CONFIG.name}
            </AppText>
            <AppText variant="body" style={{ color: theme.colors.onPrimary, opacity: 0.94 }}>
              {APP_CONFIG.tagline}
            </AppText>
            <View style={styles.heroActions}>
              <AppButton
                label="Display & Accessibility"
                onPress={() => setActiveTab('appearance')}
                variant="secondary"
                leftIcon="options-outline"
              />
            </View>
          </View>

          <InfoCallout
            variant="guidance"
            title={getSourceTypeLabel('guidance')}
            message={APP_CONFIG.positioningNotice}
          />

          <SectionHeader
            title="Citizen Guidance Areas"
            subtitle="Explore essential Panchayat and government service support"
          />

          <View style={[styles.grid, gridColumns > 1 ? styles.gridRow : undefined]}>
            {CORE_PILLARS.map((pillar) => (
              <View
                key={pillar.id}
                style={gridColumns > 1 ? styles.gridItemWide : styles.gridItemFull}
              >
                <InfoCard
                  title={pillar.title}
                  description={pillar.description}
                  icon={pillar.icon}
                />
              </View>
            ))}
          </View>

          <AppCard variant="outlined">
            <View style={styles.metaRow}>
              <StatusBadge label="Official Source" variant="official" />
              <StatusBadge label="General Guidance" variant="guidance" />
              <StatusBadge label="Offline Ready" variant="success" />
            </View>
            <AppText variant="caption" color="muted">
              Phase {APP_CONFIG.phase} Design System • v{APP_CONFIG.version}
            </AppText>
          </AppCard>
        </>
      ) : (
        <>
          <SectionHeader
            title="Theme & Contrast"
            subtitle="Choose the display mode that is clearest for you"
          />
          <AppCard variant="elevated">
            <View style={styles.wrapRow}>
              {THEME_OPTIONS.map((option) => (
                <AppButton
                  key={option}
                  label={THEME_MODE_LABELS[option]}
                  variant={mode === option ? 'primary' : 'outline'}
                  size="sm"
                  onPress={() => setMode(option)}
                />
              ))}
            </View>
          </AppCard>

          <SectionHeader
            title="Text Size"
            subtitle={`Current scale: ${Math.round(TEXT_SCALE_MULTIPLIERS[textScaleOption] * 100)}%`}
          />
          <AppCard variant="elevated">
            <View style={styles.wrapRow}>
              {TEXT_SCALE_OPTIONS.map((option) => (
                <AppButton
                  key={option}
                  label={TEXT_SCALE_LABELS[option]}
                  variant={textScaleOption === option ? 'secondary' : 'outline'}
                  size="sm"
                  onPress={() => setTextScaleOption(option)}
                />
              ))}
            </View>
            <AppText variant="body" color="secondary">
              Gramvia adapts typography so Panchayat guides stay readable for every citizen.
            </AppText>
          </AppCard>

          <SectionHeader title="Branding & Controls" subtitle="Core Phase 2 reusable components" />
          <AppCard variant="elevated">
            <View style={styles.brandRow}>
              <GramviaLogo size={64} />
              <View style={styles.brandText}>
                <AppText variant="h2" color="brand">
                  {APP_CONFIG.name}
                </AppText>
                <AppText variant="caption" color="secondary">
                  {APP_CONFIG.tagline}
                </AppText>
              </View>
            </View>

            <AppInput
              label="Search Example"
              placeholder="e.g., Community Certificate"
              value={sampleQuery}
              onChangeText={setSampleQuery}
              leftIcon="search-outline"
              rightIcon={sampleQuery ? 'close-circle' : undefined}
              rightIconAccessibilityLabel="Clear search"
              onRightIconPress={() => setSampleQuery('')}
              helperText="Type to test the accessible form field styling."
            />

            <View style={styles.wrapRow}>
              <AppButton label="Primary" onPress={() => setPreviewState('none')} size="sm" />
              <AppButton
                label="Secondary"
                variant="secondary"
                onPress={() => setPreviewState('none')}
                size="sm"
              />
              <AppButton
                label="Outline"
                variant="outline"
                onPress={() => setPreviewState('none')}
                size="sm"
              />
              <AppButton
                label="Ghost"
                variant="ghost"
                onPress={() => setPreviewState('none')}
                size="sm"
              />
            </View>

            <View style={styles.wrapRow}>
              <StatusBadge label="Success" variant="success" />
              <StatusBadge label="Warning" variant="warning" />
              <StatusBadge label="Error" variant="error" />
              <StatusBadge label="Info" variant="info" />
              <StatusBadge label="Official" variant="official" />
              <StatusBadge label="Guidance" variant="guidance" />
            </View>
          </AppCard>

          <InfoCallout
            variant="official"
            title="Verified Information Format"
            message="Official procedures always display their government source and last-verified date."
            sourceLabel="Gramvia Design Standard"
            lastVerifiedDate="Phase 2"
          />

          <SectionHeader title="State Components" subtitle="Preview loading, empty, and error UI" />
          <View style={styles.wrapRow}>
            <AppButton
              label="Loading"
              variant={previewState === 'loading' ? 'primary' : 'outline'}
              size="sm"
              onPress={() => setPreviewState('loading')}
            />
            <AppButton
              label="Empty"
              variant={previewState === 'empty' ? 'primary' : 'outline'}
              size="sm"
              onPress={() => setPreviewState('empty')}
            />
            <AppButton
              label="Error"
              variant={previewState === 'error' ? 'danger' : 'outline'}
              size="sm"
              onPress={() => setPreviewState('error')}
            />
          </View>

          {previewState === 'loading' ? (
            <LoadingScreen inline message="Loading service guidance..." />
          ) : null}
          {previewState === 'empty' ? (
            <EmptyState
              title="No matching records"
              description="Try another search keyword or clear your filters."
              actionLabel="Reset Preview"
              onActionPress={() => setPreviewState('none')}
            />
          ) : null}
          {previewState === 'error' ? (
            <ErrorState
              description="Could not refresh this view right now. Please try again."
              onRetry={() => setPreviewState('none')}
            />
          ) : null}
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 10,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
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
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  brandText: {
    flex: 1,
    gap: 2,
  },
});
