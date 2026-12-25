import { fireEvent, render, screen } from '@testing-library/react-native';

import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { SMART_SERVICE_JOURNEYS } from '@/data/smartJourneys';
import { ServicesScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  ALL_SERVICE_CATEGORIES,
  filterGovernmentServices,
  resolveJourneyOutcome,
  validateServicesCatalog,
} from '@/utils/servicesExplorer';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 6 Government Services Explorer & Smart Journey', () => {
  it('covers all 10 required service categories and passes schema validation', () => {
    const result = validateServicesCatalog(GOVERNMENT_SERVICES_CATALOG);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.totalCount).toBeGreaterThanOrEqual(16);

    for (const category of ALL_SERVICE_CATEGORIES) {
      expect(result.categoriesCovered).toContain(category);
    }
  });

  it('filters services by category and keyword', () => {
    const revenue = filterGovernmentServices(GOVERNMENT_SERVICES_CATALOG, '', 'revenue');
    expect(revenue.length).toBeGreaterThanOrEqual(2);
    expect(revenue.every((s) => s.category === 'revenue')).toBe(true);

    const ownership = filterGovernmentServices(
      GOVERNMENT_SERVICES_CATALOG,
      'house ownership',
      'all',
    );
    expect(ownership.some((s) => s.id === 'srv-property-tax-transfer')).toBe(true);
  });

  it('resolves Smart Service Journey checklist dynamically from user answers', () => {
    const houseJourney = SMART_SERVICE_JOURNEYS.find((j) => j.id === 'journey-house-ownership');
    expect(houseJourney).toBeDefined();

    const inheritanceOutcome = resolveJourneyOutcome(houseJourney!, {
      'q-reason': 'opt-inheritance',
      'q-eb': 'opt-eb-yes',
    });

    expect(inheritanceOutcome.checklist).toContain('Legal Heir Certificate');
    expect(inheritanceOutcome.checklist).toContain('Death Certificate of previous owner');
    expect(inheritanceOutcome.checklist).toContain(
      'Latest Electricity (EB) Bill & consumer number',
    );
    expect(inheritanceOutcome.notes.length).toBeGreaterThanOrEqual(1);
  });

  it('renders Explorer, expands service details, and completes Smart Service Journey in UI', async () => {
    await render(wrap(<ServicesScreen />));

    expect(screen.getByText('Government Services Explorer')).toBeTruthy();
    expect(screen.getByText('Community Certificate')).toBeTruthy();

    // Filter to Housing and expand Property Tax Name Transfer
    await fireEvent.press(screen.getByRole('button', { name: 'Housing' }));
    expect(screen.getByText('Property Tax Name Transfer (House Ownership)')).toBeTruthy();
    await fireEvent.press(screen.getAllByLabelText('View Service Details')[0]);
    expect(screen.getByText('Step-by-Step Procedure')).toBeTruthy();
    expect(screen.getByText('Fees & Timelines')).toBeTruthy();
    expect(screen.getByText('Frequently Asked Questions')).toBeTruthy();

    // Switch to Smart Journey and answer house ownership questions
    await fireEvent.press(screen.getByLabelText('Smart Journey'));
    expect(screen.getByText('“I want to change my house ownership details”')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Inheritance / Family Succession'));
    await fireEvent.press(screen.getByLabelText('Yes, update EB name too'));
    expect(screen.getByText(/Legal Heir Certificate/)).toBeTruthy();
    expect(screen.getByText(/Latest Electricity \(EB\) Bill/)).toBeTruthy();
  });
});
