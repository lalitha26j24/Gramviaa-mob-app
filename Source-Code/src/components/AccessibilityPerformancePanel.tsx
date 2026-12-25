import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { useResponsive } from '@/hooks/useResponsive';
import {
  TEXT_SCALE_LABELS,
  TEXT_SCALE_MULTIPLIERS,
  TextScaleOption,
  THEME_MODE_LABELS,
  ThemeMode,
  useTheme,
} from '@/theme';
import {
  getAccessibleTouchTarget,
  getContrastRatio,
  getPerformanceProfile,
  meetsWcagAA,
} from '@/utils/accessibility';
import { getLowBandwidthPolicy } from '@/utils/networkPolicy';

const A11Y_PREFS_KEY = 'gramvia_a11y_perf_v1';

interface A11yPerfPrefs {
  lowEndMode: boolean;
  dataSaverMode: boolean;
  enhancedScreenReader: boolean;
}

const DEFAULT_PREFS: A11yPerfPrefs = {
  lowEndMode: false,
  dataSaverMode: true,
  enhancedScreenReader: true,
};

const THEME_OPTIONS: ThemeMode[] = ['light', 'dark', 'highContrast'];
const TEXT_SCALE_OPTIONS: TextScaleOption[] = ['small', 'medium', 'large', 'extraLarge'];

export function AccessibilityPerformancePanel() {
  const { theme, mode, setMode, textScaleOption, setTextScaleOption } = useTheme();
  const responsive = useResponsive();
  const [prefs, setPrefs] = useState<A11yPerfPrefs>(DEFAULT_PREFS);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(A11Y_PREFS_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const parsed = JSON.parse(raw) as Partial<A11yPerfPrefs>;
        setPrefs({
          lowEndMode: Boolean(parsed.lowEndMode),
          dataSaverMode: parsed.dataSaverMode ?? true,
          enhancedScreenReader: parsed.enhancedScreenReader ?? true,
        });
      })
      .catch(() => {
        // Ignore read errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const updatePrefs = (next: A11yPerfPrefs, note: string) => {
    setPrefs(next);
    setAnnouncement(note);
    AsyncStorage.setItem(A11Y_PREFS_KEY, JSON.stringify(next)).catch(() => {
      // Ignore write errors safely.
    });
  };

  const bodyContrast = useMemo(
    () => getContrastRatio(theme.colors.textPrimary, theme.colors.background),
    [theme.colors.textPrimary, theme.colors.background],
  );
  const primaryContrast = useMemo(
    () => getContrastRatio(theme.colors.onPrimary, theme.colors.primary),
    [theme.colors.onPrimary, theme.colors.primary],
  );
  const perfProfile = useMemo(() => getPerformanceProfile(prefs.lowEndMode), [prefs.lowEndMode]);
  const networkPolicy = useMemo(
    () => getLowBandwidthPolicy(prefs.dataSaverMode),
    [prefs.dataSaverMode],
  );

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="official"
        icon="accessibility-outline"
        title="Accessibility & Performance Center"
        message="Tune Gramvia for TalkBack screen readers, large text, high contrast, low-end Android devices, slow mobile internet, and different screen sizes."
      />

      {announcement ? (
        <AppText variant="caption" color="brand" accessibilityLiveRegion="polite">
          {announcement}
        </AppText>
      ) : null}

      {/* 1. High Contrast & Theme */}
      <SectionHeader
        title="1. Theme & High Contrast"
        subtitle="WCAG 2.1 contrast check computed live for the active theme"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          {THEME_OPTIONS.map((option) => (
            <AppButton
              key={option}
              label={THEME_MODE_LABELS[option]}
              size="sm"
              variant={mode === option ? 'primary' : 'outline'}
              onPress={() => {
                setMode(option);
                setAnnouncement(`Theme switched to ${THEME_MODE_LABELS[option]}.`);
              }}
            />
          ))}
        </View>

        <View style={styles.chipRow}>
          <StatusBadge
            label={`Body Contrast ${bodyContrast}:1`}
            variant={
              meetsWcagAA(theme.colors.textPrimary, theme.colors.background) ? 'success' : 'warning'
            }
          />
          <StatusBadge
            label={`Button Contrast ${primaryContrast}:1`}
            variant={
              meetsWcagAA(theme.colors.onPrimary, theme.colors.primary) ? 'success' : 'warning'
            }
          />
        </View>
        <AppText variant="caption" color="secondary">
          High Contrast mode enforces pure black/white contrast, thicker 2px borders, and removes
          decorative shadows.
        </AppText>
      </AppCard>

      {/* 2. Large Text */}
      <SectionHeader
        title="2. Adjustable Large Text"
        subtitle={`Current scale: ${Math.round(TEXT_SCALE_MULTIPLIERS[textScaleOption] * 100)}%`}
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          {TEXT_SCALE_OPTIONS.map((option) => (
            <AppButton
              key={option}
              label={TEXT_SCALE_LABELS[option]}
              size="sm"
              variant={textScaleOption === option ? 'secondary' : 'outline'}
              onPress={() => {
                setTextScaleOption(option);
                setAnnouncement(`Text size set to ${TEXT_SCALE_LABELS[option]}.`);
              }}
            />
          ))}
        </View>
        <AppText variant="body" color="primary">
          Preview: Attend Gram Sabha meetings to review village water, road, and lighting
          priorities.
        </AppText>
      </AppCard>

      {/* 3. Screen Readers */}
      <SectionHeader
        title="3. Screen Reader (TalkBack)"
        subtitle="Semantic roles, accessible labels & comfortable touch targets"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <StatusBadge
            label={prefs.enhancedScreenReader ? 'Enhanced Hints ON' : 'Standard Labels'}
            variant={prefs.enhancedScreenReader ? 'success' : 'neutral'}
          />
          <StatusBadge
            label={`Min Touch Target: ${getAccessibleTouchTarget(prefs.enhancedScreenReader)}dp`}
            variant="info"
          />
        </View>
        <AppText variant="body" color="secondary">
          All navigation tabs, buttons, checkboxes, and alerts expose accessible roles and live
          regions for Android TalkBack and iOS VoiceOver.
        </AppText>
        <AppButton
          label={
            prefs.enhancedScreenReader
              ? 'Use Standard Touch Targets (44dp)'
              : 'Enable Enhanced Hints (48dp)'
          }
          size="sm"
          variant={prefs.enhancedScreenReader ? 'outline' : 'primary'}
          onPress={() =>
            updatePrefs(
              { ...prefs, enhancedScreenReader: !prefs.enhancedScreenReader },
              prefs.enhancedScreenReader
                ? 'Standard screen reader hints selected.'
                : 'Enhanced TalkBack hints and 48dp touch targets enabled.',
            )
          }
        />
      </AppCard>

      {/* 4. Low-End Android Performance */}
      <SectionHeader
        title="4. Low-End Android Optimization"
        subtitle="Reduces memory use, shadows, and animations"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <StatusBadge
            label={perfProfile.lowEndMode ? 'Low-End Mode ON' : 'Standard Rendering'}
            variant={perfProfile.lowEndMode ? 'success' : 'guidance'}
          />
          <StatusBadge label={`List Window: ${perfProfile.windowSize}`} variant="info" />
          <StatusBadge
            label={perfProfile.animationsEnabled ? 'Motion ON' : 'Reduced Motion'}
            variant="neutral"
          />
        </View>
        <AppText variant="caption" color="secondary">
          Initial batch: {perfProfile.initialNumToRender} items • Thumbnail quality:{' '}
          {Math.round(perfProfile.thumbnailQuality * 100)}% • Clipped subviews:{' '}
          {perfProfile.removeClippedSubviews ? 'Enabled' : 'Default'}
        </AppText>
        <AppButton
          label={prefs.lowEndMode ? 'Disable Low-End Android Mode' : 'Enable Low-End Android Mode'}
          size="sm"
          variant={prefs.lowEndMode ? 'outline' : 'primary'}
          leftIcon="speedometer-outline"
          onPress={() =>
            updatePrefs(
              { ...prefs, lowEndMode: !prefs.lowEndMode },
              prefs.lowEndMode
                ? 'Standard rendering profile restored.'
                : 'Low-End Android performance mode enabled.',
            )
          }
        />
      </AppCard>

      {/* 5. Low Internet / Data Saver */}
      <SectionHeader
        title="5. Low Internet & Data Saver"
        subtitle="Keeps Gramvia usable on slow rural mobile networks"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <StatusBadge
            label={networkPolicy.dataSaverEnabled ? 'Data Saver ON' : 'Standard Network'}
            variant={networkPolicy.dataSaverEnabled ? 'success' : 'info'}
            icon="cellular-outline"
          />
          <StatusBadge
            label={`Timeout: ${networkPolicy.requestTimeoutMs / 1000}s`}
            variant="guidance"
          />
        </View>
        <AppText variant="body" color="secondary">
          {networkPolicy.summary}
        </AppText>
        <AppText variant="caption" color="muted">
          Max retries: {networkPolicy.maxRetries} • Background image prefetch:{' '}
          {networkPolicy.prefetchImages ? 'Allowed' : 'Disabled'}
        </AppText>
        <AppButton
          label={prefs.dataSaverMode ? 'Switch to Standard Network' : 'Enable Data Saver Mode'}
          size="sm"
          variant={prefs.dataSaverMode ? 'outline' : 'secondary'}
          leftIcon="cloud-offline-outline"
          onPress={() =>
            updatePrefs(
              { ...prefs, dataSaverMode: !prefs.dataSaverMode },
              prefs.dataSaverMode
                ? 'Standard network mode active.'
                : 'Data Saver mode enabled for low-internet connections.',
            )
          }
        />
      </AppCard>

      {/* 6. Different Screen Sizes */}
      <SectionHeader
        title="6. Responsive Screen Metrics"
        subtitle="Adapts automatically from compact phones to tablets"
      />
      <AppCard variant="outlined">
        <View style={styles.chipRow}>
          <StatusBadge label={`Size Class: ${responsive.sizeClass}`} variant="official" />
          <StatusBadge label={responsive.isLandscape ? 'Landscape' : 'Portrait'} variant="info" />
          <StatusBadge label={`Columns: ${responsive.gridColumns}`} variant="guidance" />
        </View>
        <AppText variant="caption" color="secondary">
          Viewport: {Math.round(responsive.width)} × {Math.round(responsive.height)} dp • Horizontal
          padding: {responsive.horizontalPadding}dp • Card padding: {responsive.cardPadding}dp
        </AppText>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
