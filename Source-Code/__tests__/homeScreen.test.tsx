import { render, screen } from '@testing-library/react-native';

import HomeScreen from '@/app/index';
import { APP_CONFIG, CORE_PILLARS } from '@/constants/appConfig';

describe('HomeScreen baseline', () => {
  it('renders Gramvia identity, disclaimer, and core pillars', async () => {
    await render(<HomeScreen />);

    expect(screen.getByText(APP_CONFIG.name)).toBeTruthy();
    expect(screen.getByText(APP_CONFIG.tagline)).toBeTruthy();
    expect(screen.getByText(APP_CONFIG.initialRegion)).toBeTruthy();
    expect(screen.getByText(APP_CONFIG.positioningNotice)).toBeTruthy();
    expect(screen.getByText('General Guidance')).toBeTruthy();

    for (const pillar of CORE_PILLARS) {
      expect(screen.getByText(pillar.title)).toBeTruthy();
    }
  });
});
