import { fireEvent, render, screen } from '@testing-library/react-native';

import { APP_CONFIG } from '@/constants/appConfig';
import { HomeScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';

describe('HomeScreen Phase 3', () => {
  it('renders Gramvia identity, guest access badge, location card, and quick actions', async () => {
    await render(
      <ThemeProvider initialMode="light">
        <AppProvider initialOnboardingCompleted skipHydration>
          <HomeScreen />
        </AppProvider>
      </ThemeProvider>,
    );

    expect(screen.getAllByText(APP_CONFIG.name).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(APP_CONFIG.tagline)).toBeTruthy();
    expect(screen.getByText('Guest Access')).toBeTruthy();
    expect(screen.getByText('Selected Local Body')).toBeTruthy();
    expect(screen.getByText('Services (15)')).toBeTruthy();
    expect(screen.getByText('AI Assistant')).toBeTruthy();
    expect(screen.getByText('Report Issues')).toBeTruthy();
    expect(screen.getByText('My Activity (0)')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Explore Services'));
    expect(screen.getByText('General Guidance')).toBeTruthy();
  });
});
