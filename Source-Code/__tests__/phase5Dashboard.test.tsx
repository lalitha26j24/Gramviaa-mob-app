import { fireEvent, render, screen } from '@testing-library/react-native';

import {
  CITIZEN_AWARENESS_TIPS,
  NEARBY_OFFICE_TYPES,
  VERIFIED_ANNOUNCEMENTS,
  VILLAGE_DEVELOPMENT_HIGHLIGHTS,
  WELFARE_SCHEME_PREVIEWS,
} from '@/data/dashboardData';
import { HomeScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { runUniversalSearch } from '@/utils/universalSearch';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 5 Intelligent Home Dashboard', () => {
  it('verifies all dashboard reference datasets use HTTPS official URLs and ISO dates', () => {
    const isoDate = /^\d{4}-\d{2}-\d{2}$/;
    const httpsUrl = /^https:\/\//;

    for (const s of WELFARE_SCHEME_PREVIEWS) {
      expect(s.officialPortalUrl).toMatch(httpsUrl);
      expect(s.lastVerifiedDate).toMatch(isoDate);
    }
    for (const o of NEARBY_OFFICE_TYPES) {
      expect(o.officialPortalUrl).toMatch(httpsUrl);
      expect(o.lastVerifiedDate).toMatch(isoDate);
    }
    for (const a of VERIFIED_ANNOUNCEMENTS) {
      expect(a.sourceUrl).toMatch(httpsUrl);
      expect(a.lastVerifiedDate).toMatch(isoDate);
    }
    for (const h of VILLAGE_DEVELOPMENT_HIGHLIGHTS) {
      expect(h.portalUrl).toMatch(httpsUrl);
      expect(h.lastVerifiedDate).toMatch(isoDate);
    }
    expect(CITIZEN_AWARENESS_TIPS.length).toBeGreaterThanOrEqual(4);
  });

  it('runs universal search across guides, schemes, offices, notices, and FAQs', () => {
    expect(runUniversalSearch('')).toEqual([]);

    const gramSabhaResults = runUniversalSearch('Gram Sabha');
    expect(gramSabhaResults.some((r) => r.type === 'guide')).toBe(true);
    expect(gramSabhaResults.some((r) => r.type === 'announcement')).toBe(true);

    const esevaiResults = runUniversalSearch('e-Sevai');
    expect(esevaiResults.some((r) => r.type === 'office')).toBe(true);

    const aadhaarFaq = runUniversalSearch('Aadhaar');
    expect(aadhaarFaq.some((r) => r.type === 'faq')).toBe(true);
  });

  it('supports interactive universal search, checklist toggles, recent guide tracking, and awareness tip cycling', async () => {
    await render(wrap(<HomeScreen />));

    // Universal search live filtering & empty state
    const searchInput = screen.getByLabelText('Universal Search');
    await fireEvent.changeText(searchInput, 'MGNREGA');
    expect(screen.getAllByText('MGNREGA Rural Employment').length).toBeGreaterThanOrEqual(1);

    await fireEvent.changeText(searchInput, 'zzznonexistentkeyword');
    expect(screen.getByText('No matching results')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Clear Search'));

    // Saved checklist interactive toggle
    expect(screen.getByText('0 / 4 Ready')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Recent passport-size photograph'));
    expect(screen.getByText('1 / 4 Ready')).toBeTruthy();

    // Pressing a frequent service populates Recent Guides & Continue Where You Left Off
    await fireEvent.press(screen.getByLabelText('Property Tax'));
    expect(screen.getByText('Continue Where You Left Off')).toBeTruthy();
    expect(screen.queryByText('No recent guides yet')).toBeNull();

    // Citizen awareness tip cycles to next tip
    expect(screen.getByText('Always Collect an Official Receipt')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Next Tip'));
    expect(screen.getByText('Double-Check Name Spelling')).toBeTruthy();
  }, 15000);
});
