import { APP_CONFIG, CORE_PILLARS, SUPPORTED_LANGUAGES } from '@/constants/appConfig';
import { getSourceTypeLabel, normalizeText } from '@/utils';

describe('Gramvia app configuration & utilities', () => {
  it('defines the official Gramvia project identity', () => {
    expect(APP_CONFIG.name).toBe('Gramvia');
    expect(APP_CONFIG.tagline).toBe('Your Village. Your Rights. Your Digital Guide.');
    expect(APP_CONFIG.initialRegion).toBe('Tamil Nadu, India');
    expect(APP_CONFIG.packageId).toBe('com.gramvia.app');
    expect(APP_CONFIG.positioningNotice).toContain('not a replacement for official government');
  });

  it('includes English, Tamil, and Hindi language definitions', () => {
    const codes = SUPPORTED_LANGUAGES.map((lang) => lang.code);
    expect(codes).toEqual(['en', 'ta', 'hi']);
  });

  it('defines the four core citizen guidance pillars', () => {
    expect(CORE_PILLARS).toHaveLength(4);
    for (const pillar of CORE_PILLARS) {
      expect(pillar.title.length).toBeGreaterThan(0);
      expect(pillar.description.length).toBeGreaterThan(0);
    }
  });

  it('labels official sources differently from general guidance', () => {
    expect(getSourceTypeLabel('official')).toBe('Official Source');
    expect(getSourceTypeLabel('guidance')).toBe('General Guidance');
  });

  it('normalizes extra whitespace in text', () => {
    expect(normalizeText('  Gram   Sabha   Meeting  ')).toBe('Gram Sabha Meeting');
  });
});
