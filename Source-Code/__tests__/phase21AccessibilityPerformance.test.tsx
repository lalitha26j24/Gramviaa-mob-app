import { fireEvent, render, screen } from '@testing-library/react-native';

import { computeResponsiveMetrics } from '@/hooks/useResponsive';
import { AccessibilityPerformanceScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { darkPalette, highContrastPalette, lightPalette, ThemeProvider } from '@/theme';
import {
  calculateRelativeLuminance,
  getAccessibleTouchTarget,
  getContrastRatio,
  getPerformanceProfile,
  meetsWcagAA,
} from '@/utils/accessibility';
import { fetchWithTimeout, getLowBandwidthPolicy } from '@/utils/networkPolicy';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 21 Accessibility & Performance', () => {
  it('computes WCAG 2.1 luminance and contrast ratios accurately for all palettes', () => {
    expect(calculateRelativeLuminance('#000000')).toBeCloseTo(0, 4);
    expect(calculateRelativeLuminance('#FFFFFF')).toBeCloseTo(1, 4);
    expect(getContrastRatio('#000000', '#FFFFFF')).toBe(21);
    expect(getContrastRatio('#000', '#fff')).toBe(21);
    expect(calculateRelativeLuminance('invalid')).toBe(0);

    // Every Gramvia palette must pass WCAG AA (4.5:1) for body and primary button text
    for (const palette of [lightPalette, darkPalette, highContrastPalette]) {
      expect(meetsWcagAA(palette.textPrimary, palette.background)).toBe(true);
      expect(meetsWcagAA(palette.onPrimary, palette.primary)).toBe(true);
    }
    expect(meetsWcagAA('#777777', '#888888')).toBe(false);
    expect(meetsWcagAA('#767676', '#FFFFFF', true)).toBe(true);
  });

  it('returns low-end Android performance profiles and comfortable touch targets', () => {
    expect(getAccessibleTouchTarget(false)).toBe(44);
    expect(getAccessibleTouchTarget(true)).toBe(48);

    const standard = getPerformanceProfile(false);
    const lowEnd = getPerformanceProfile(true);
    expect(standard.animationsEnabled).toBe(true);
    expect(standard.heavyShadowsEnabled).toBe(true);
    expect(lowEnd.lowEndMode).toBe(true);
    expect(lowEnd.animationsEnabled).toBe(false);
    expect(lowEnd.heavyShadowsEnabled).toBe(false);
    expect(lowEnd.removeClippedSubviews).toBe(true);
    expect(lowEnd.windowSize).toBeLessThan(standard.windowSize);
    expect(lowEnd.initialNumToRender).toBeLessThan(standard.initialNumToRender);
    expect(lowEnd.thumbnailQuality).toBeLessThan(standard.thumbnailQuality);
  });

  it('returns low-bandwidth policies and handles fetchWithTimeout success and abort', async () => {
    const saver = getLowBandwidthPolicy(true);
    const standard = getLowBandwidthPolicy(false);
    expect(saver.dataSaverEnabled).toBe(true);
    expect(saver.prefetchImages).toBe(false);
    expect(saver.preferCachedContent).toBe(true);
    expect(saver.maxRetries).toBeLessThan(standard.maxRetries);
    expect(standard.prefetchImages).toBe(true);

    const okResponse = { ok: true, status: 200 } as Response;
    const mockOkFetch = jest.fn(async () => okResponse) as unknown as typeof fetch;
    const result = await fetchWithTimeout('https://example.org/data', {}, 500, mockOkFetch);
    expect(result.status).toBe(200);

    const abortingFetch = jest.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new Error('Request aborted'));
          });
        }),
    ) as unknown as typeof fetch;

    await expect(
      fetchWithTimeout('https://example.org/slow', {}, 25, abortingFetch),
    ).rejects.toThrow('Request aborted');
  });

  it('classifies responsive screen sizes from compact phones to wide displays', () => {
    const compact = computeResponsiveMetrics(320, 568);
    expect(compact.sizeClass).toBe('compact');
    expect(compact.isCompact).toBe(true);
    expect(compact.horizontalPadding).toBe(12);
    expect(compact.cardPadding).toBe(12);
    expect(compact.gridColumns).toBe(1);

    const phone = computeResponsiveMetrics(390, 844);
    expect(phone.sizeClass).toBe('phone');
    expect(phone.isPhone).toBe(true);
    expect(phone.isLandscape).toBe(false);

    const phablet = computeResponsiveMetrics(520, 900);
    expect(phablet.sizeClass).toBe('phablet');

    const tablet = computeResponsiveMetrics(820, 1180);
    expect(tablet.sizeClass).toBe('tablet');
    expect(tablet.isTablet).toBe(true);
    expect(tablet.horizontalPadding).toBe(24);
    expect(tablet.cardPadding).toBe(20);
    expect(tablet.maxContentWidth).toBe(760);
    expect(tablet.gridColumns).toBe(2);

    const wide = computeResponsiveMetrics(1280, 720);
    expect(wide.sizeClass).toBe('wide');
    expect(wide.isLandscape).toBe(true);
    expect(wide.gridColumns).toBe(3);
  });

  it('renders AccessibilityPerformanceScreen and updates theme, text scale, and toggles', async () => {
    await render(wrap(<AccessibilityPerformanceScreen />));

    expect(screen.getByText('Accessibility & Performance Center')).toBeTruthy();
    expect(screen.getByText(/Body Contrast \d+(\.\d+)?:1/)).toBeTruthy();
    expect(screen.getByText(/Button Contrast \d+(\.\d+)?:1/)).toBeTruthy();
    expect(screen.getByText('Min Touch Target: 48dp')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'High Contrast' }));
    expect(screen.getByText('Theme switched to High Contrast.')).toBeTruthy();
    expect(screen.getByText('Body Contrast 21:1')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Extra Large' }));
    expect(screen.getByText('Text size set to Extra Large.')).toBeTruthy();
    expect(screen.getByText('Current scale: 130%')).toBeTruthy();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Use Standard Touch Targets (44dp)' }),
    );
    expect(screen.getByText('Standard screen reader hints selected.')).toBeTruthy();
    expect(screen.getByText('Min Touch Target: 44dp')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Enable Low-End Android Mode' }));
    expect(screen.getByText('Low-End Android performance mode enabled.')).toBeTruthy();
    expect(screen.getByText('Low-End Mode ON')).toBeTruthy();
    expect(screen.getByText('Reduced Motion')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Switch to Standard Network' }));
    expect(screen.getByText('Standard network mode active.')).toBeTruthy();
    expect(screen.getByText('Standard Network')).toBeTruthy();
  });
});
