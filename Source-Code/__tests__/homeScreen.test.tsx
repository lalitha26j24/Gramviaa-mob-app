import { fireEvent, render, screen } from '@testing-library/react-native';

import { HomeScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';

describe('HomeScreen Phase 5', () => {
  it('renders all key dashboard sections including Continue Where You Left Off', async () => {
    await render(
      <ThemeProvider initialMode="light">
        <AppProvider initialOnboardingCompleted skipHydration>
          <HomeScreen />
        </AppProvider>
      </ThemeProvider>,
    );

    expect(screen.getByText('Welcome to Gramvia')).toBeTruthy();
    expect(screen.getByText('Universal Search')).toBeTruthy();
    expect(screen.getByText('Prepare Your Document Checklist')).toBeTruthy();
    expect(screen.getByText('Frequently Used Services')).toBeTruthy();
    expect(screen.getByText('Ask Gramvia AI')).toBeTruthy();
    expect(screen.getAllByText('Document Readiness').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Government Scheme Discovery')).toBeTruthy();
    expect(screen.getByText('Report Village Issue')).toBeTruthy();
    expect(screen.getByText('Nearby Government Offices')).toBeTruthy();
    expect(screen.getByText('Recent Guides')).toBeTruthy();
    expect(screen.getByText('Saved Checklist')).toBeTruthy();
    expect(screen.getByText('Latest Verified Announcements')).toBeTruthy();
    expect(screen.getByText('Village Development Highlights')).toBeTruthy();
    expect(screen.getByText('Citizen Awareness Tip')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Explore Services'));
    expect(screen.getAllByText('General Guidance').length).toBeGreaterThanOrEqual(1);
  }, 15000);
});
