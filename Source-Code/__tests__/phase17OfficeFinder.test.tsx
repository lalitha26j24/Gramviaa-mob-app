import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Location from 'expo-location';

import { GOVERNMENT_OFFICES_DIRECTORY } from '@/data/offices';
import { OfficeFinderScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  ALL_OFFICE_CATEGORIES,
  buildMapsDirectionsUrl,
  buildMapsSearchUrl,
  filterOffices,
  validateOfficeDirectory,
} from '@/utils/offices';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 17 Government Office Finder', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('covers Panchayat, BDO, District, and e-Sevai categories and passes validation', () => {
    const result = validateOfficeDirectory(GOVERNMENT_OFFICES_DIRECTORY);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    for (const cat of ALL_OFFICE_CATEGORIES) {
      expect(result.categoriesCovered).toContain(cat);
    }
  });

  it('builds safe HTTPS Google Maps search and directions URLs', () => {
    const mapUrl = buildMapsSearchUrl('Madurai District Collectorate');
    expect(mapUrl).toContain('https://www.google.com/maps/search/?api=1&query=');

    const dirNoOrigin = buildMapsDirectionsUrl('Melur BDO');
    expect(dirNoOrigin).toContain('https://www.google.com/maps/dir/?api=1&destination=');

    const dirWithOrigin = buildMapsDirectionsUrl('Melur BDO', {
      latitude: 10.0308,
      longitude: 78.3402,
    });
    expect(dirWithOrigin).toContain('origin=10.03080%2C78.34020');
  });

  it('filters offices by type, district, and keyword', () => {
    const maduraiBdo = filterOffices(GOVERNMENT_OFFICES_DIRECTORY, '', 'bdo', 'madurai');
    expect(maduraiBdo.some((o) => o.id === 'off-madurai-melur-bdo')).toBe(true);
    expect(maduraiBdo.every((o) => o.category === 'bdo')).toBe(true);

    const esevai = filterOffices(GOVERNMENT_OFFICES_DIRECTORY, 'locator', 'esevai', 'all');
    expect(esevai.some((o) => o.id === 'off-tn-esevai-statewide')).toBe(true);
  });

  it('renders office finder, filters by type/district, and attaches GPS origin for directions', async () => {
    await render(wrap(<OfficeFinderScreen />));

    expect(screen.getByText('Government Office Finder')).toBeTruthy();
    expect(screen.getByText('Madurai District Collectorate')).toBeTruthy();

    // Tap Use My Location for Directions (explicit foreground GPS permission)
    await fireEvent.press(screen.getByRole('button', { name: 'Use My Location for Directions' }));
    expect(Location.requestForegroundPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Origin: 10\.03080, 78\.34020/)).toBeTruthy();

    // Filter to BDO Office
    await fireEvent.press(screen.getByRole('button', { name: 'BDO Office' }));
    expect(screen.getByText('Melur Block Development Office (BDO)')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Directions' })).toBeTruthy();
  });
});
