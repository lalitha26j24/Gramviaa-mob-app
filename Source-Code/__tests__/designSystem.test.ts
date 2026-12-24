import { computeResponsiveMetrics } from '@/hooks/useResponsive';
import { buildTheme, palettes, TEXT_SCALE_MULTIPLIERS, ThemeMode } from '@/theme';

describe('Gramvia design system tokens & responsiveness', () => {
  it('defines light, dark, and high-contrast palettes with deep green primary and navy secondary in light mode', () => {
    expect(palettes.light.primary).toBe('#14532D');
    expect(palettes.light.secondary).toBe('#1E3A5F');
    expect(palettes.light.background).toBe('#FAF8F3');
    expect(palettes.light.surface).toBe('#F2EFE8');

    const modes: ThemeMode[] = ['light', 'dark', 'highContrast'];
    for (const mode of modes) {
      const built = buildTheme(mode, 'medium');
      expect(built.colors.success).toBeTruthy();
      expect(built.colors.warning).toBeTruthy();
      expect(built.colors.error).toBeTruthy();
      expect(built.colors.info).toBeTruthy();
    }
  });

  it('uses thicker borders and disables shadows in high-contrast mode', () => {
    const hc = buildTheme('highContrast', 'medium');
    expect(hc.isHighContrast).toBe(true);
    expect(hc.borderWidth).toBe(2);
    expect(hc.shadows.md).toEqual({});
    expect(hc.colors.background).toBe('#FFFFFF');
    expect(hc.colors.textPrimary).toBe('#000000');
  });

  it('scales typography cleanly across adjustable text size options', () => {
    const small = buildTheme('light', 'small');
    const medium = buildTheme('light', 'medium');
    const large = buildTheme('light', 'large');
    const xl = buildTheme('light', 'extraLarge');

    expect(TEXT_SCALE_MULTIPLIERS.small).toBeLessThan(TEXT_SCALE_MULTIPLIERS.medium);
    expect(TEXT_SCALE_MULTIPLIERS.large).toBeGreaterThan(TEXT_SCALE_MULTIPLIERS.medium);
    expect(TEXT_SCALE_MULTIPLIERS.extraLarge).toBeGreaterThan(TEXT_SCALE_MULTIPLIERS.large);

    expect(small.scaleFont(16)).toBeLessThan(medium.scaleFont(16));
    expect(large.scaleFont(16)).toBeGreaterThan(medium.scaleFont(16));
    expect(xl.scaleFont(16)).toBeGreaterThan(large.scaleFont(16));
  });

  it('computes responsive layout metrics for compact phones, phones, and tablets', () => {
    const compact = computeResponsiveMetrics(320, 640);
    expect(compact.isCompact).toBe(true);
    expect(compact.horizontalPadding).toBe(12);
    expect(compact.gridColumns).toBe(1);

    const phone = computeResponsiveMetrics(390, 844);
    expect(phone.isPhone).toBe(true);
    expect(phone.isTablet).toBe(false);
    expect(phone.horizontalPadding).toBe(16);

    const tablet = computeResponsiveMetrics(820, 1180);
    expect(tablet.isTablet).toBe(true);
    expect(tablet.horizontalPadding).toBe(24);
    expect(tablet.maxContentWidth).toBe(760);
    expect(tablet.gridColumns).toBe(2);
  });
});
