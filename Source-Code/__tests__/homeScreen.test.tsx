import { fireEvent, render, screen } from '@testing-library/react-native';

import HomeScreen from '@/app/index';
import { APP_CONFIG, CORE_PILLARS } from '@/constants/appConfig';
import { ThemeProvider } from '@/theme';

describe('HomeScreen Phase 2', () => {
  it('renders Gramvia branding, disclaimer, pillars, and switches to Design & Access tab', async () => {
    await render(
      <ThemeProvider initialMode="light">
        <HomeScreen />
      </ThemeProvider>,
    );

    expect(screen.getAllByText(APP_CONFIG.name).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(APP_CONFIG.tagline)).toBeTruthy();
    expect(screen.getByText(APP_CONFIG.positioningNotice)).toBeTruthy();

    for (const pillar of CORE_PILLARS) {
      expect(screen.getByText(pillar.title)).toBeTruthy();
    }

    await fireEvent.press(screen.getByLabelText('Design & Access'));
    expect(screen.getByText('Theme & Contrast')).toBeTruthy();
    expect(screen.getByText('High Contrast')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('High Contrast'));
    await fireEvent.press(screen.getByLabelText('Extra Large'));
    expect(screen.getByText('Current scale: 130%')).toBeTruthy();
  });
});
