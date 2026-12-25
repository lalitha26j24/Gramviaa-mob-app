import { fireEvent, render, screen } from '@testing-library/react-native';

import { GOVERNMENT_SCHEMES, SCHEME_SUGGESTION_DISCLAIMER } from '@/data/schemes';
import { SchemeFinderScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  filterSchemes,
  suggestSchemesForProfile,
  validateSchemeCatalog,
} from '@/utils/schemeFinder';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 11 Government Scheme Finder', () => {
  it('validates Central and Tamil Nadu scheme records with HTTPS official links', () => {
    const result = validateSchemeCatalog(GOVERNMENT_SCHEMES);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.centralCount).toBeGreaterThanOrEqual(5);
    expect(result.tamilNaduCount).toBeGreaterThanOrEqual(5);
  });

  it('filters schemes by government level, category, and search query', () => {
    const tnSchemes = filterSchemes(GOVERNMENT_SCHEMES, '', 'tamil_nadu', 'all');
    expect(tnSchemes.every((s) => s.level === 'tamil_nadu')).toBe(true);

    const centralHealth = filterSchemes(GOVERNMENT_SCHEMES, 'ayushman', 'central', 'health');
    expect(centralHealth.some((s) => s.id === 'sch-pmjay')).toBe(true);
  });

  it('suggests schemes ranked by matching citizen tags', () => {
    expect(suggestSchemesForProfile(GOVERNMENT_SCHEMES, [])).toEqual([]);

    const studentWoman = suggestSchemesForProfile(GOVERNMENT_SCHEMES, ['student', 'woman']);
    expect(studentWoman[0].scheme.id).toBe('sch-tn-pudhumai-penn');
    expect(studentWoman[0].matchCount).toBe(2);
    expect(studentWoman[0].suggestionReason).toContain('Student');
  });

  it('renders eligibility matcher, filters, and expands scheme benefits/documents in UI', async () => {
    await render(wrap(<SchemeFinderScreen />));

    expect(screen.getByText('Scheme Finder')).toBeTruthy();
    expect(screen.getByText(new RegExp(SCHEME_SUGGESTION_DISCLAIMER))).toBeTruthy();

    // Select Farmer tag to generate eligibility suggestions
    await fireEvent.press(screen.getByRole('button', { name: 'Farmer' }));
    expect(screen.getByText(/Suggested For You/)).toBeTruthy();
    expect(
      screen.getAllByText('PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)').length,
    ).toBeGreaterThanOrEqual(1);

    // Filter to Central Govt. and expand first scheme
    await fireEvent.press(screen.getByRole('button', { name: 'Central Govt.' }));
    await fireEvent.press(screen.getAllByRole('button', { name: 'View Benefits & Documents' })[0]);

    expect(screen.getAllByText('Benefits').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Required Documents').length).toBeGreaterThanOrEqual(1);
  }, 15000);
});
