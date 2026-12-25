import { fireEvent, render, screen } from '@testing-library/react-native';

import { HomeScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  buildSmartSearchIndex,
  getSearchSuggestions,
  levenshteinDistance,
  runSmartSearch,
} from '@/utils/smartSearchEngine';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 8 Smart Search (Tamil + English, fuzzy, synonyms, filters, voice)', () => {
  it('indexes all 6 required entity types', () => {
    const index = buildSmartSearchIndex();
    const types = new Set(index.map((i) => i.entityType));

    expect(types.has('service')).toBe(true);
    expect(types.has('scheme')).toBe(true);
    expect(types.has('document')).toBe(true);
    expect(types.has('office')).toBe(true);
    expect(types.has('guide')).toBe(true);
    expect(types.has('faq')).toBe(true);
  });

  it('supports typo tolerance via bounded Levenshtein edit distance', () => {
    expect(levenshteinDistance('community', 'comunity')).toBe(1);
    expect(levenshteinDistance('water', 'watter')).toBe(1);

    const misspelled = runSmartSearch('comunity certifcate');
    expect(misspelled.some((r) => r.title.toLowerCase().includes('community'))).toBe(true);
  });

  it('resolves Tamil, Tanglish, and English synonyms accurately', () => {
    const tamilTax = runSmartSearch('வீட்டு வரி');
    expect(tamilTax.some((r) => r.title.toLowerCase().includes('property tax'))).toBe(true);
    expect(tamilTax[0].matchedVia).toBe('tamil');

    const tanglishWater = runSmartSearch('kudineer');
    expect(tanglishWater.some((r) => r.title.toLowerCase().includes('water'))).toBe(true);

    const hundredDays = runSmartSearch('100 days');
    expect(hundredDays.some((r) => r.title.toLowerCase().includes('mgnrega'))).toBe(true);

    const filteredDocs = runSmartSearch('patta', { filterType: 'document' });
    expect(filteredDocs.length).toBeGreaterThan(0);
    expect(filteredDocs.every((r) => r.entityType === 'document')).toBe(true);
  });

  it('returns prioritized bilingual suggestions', () => {
    const taSuggestions = getSearchSuggestions('', 'ta');
    expect(taSuggestions[0].language).toBe('ta');

    const autoSuggestions = getSearchSuggestions('gram');
    expect(autoSuggestions.some((s) => s.label.toLowerCase().includes('gram'))).toBe(true);
  });

  it('renders filter pills, Tamil results, and honest voice search fallback in UI', async () => {
    await render(wrap(<HomeScreen />));

    // Open Voice Search honest panel and choose a Tamil phrase
    await fireEvent.press(screen.getByRole('button', { name: 'Voice Search' }));
    expect(screen.getByText('Voice Search (English / தமிழ் / हिन्दी)')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: '“வீட்டு வரி”' }));

    expect(screen.getAllByText(/Property Tax/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: 'Documents' })).toBeTruthy();

    // Filter down to Documents only
    await fireEvent.press(screen.getByRole('button', { name: 'Documents' }));
    expect(screen.getAllByText(/Property Tax/i).length).toBeGreaterThanOrEqual(1);
  }, 15000);
});
