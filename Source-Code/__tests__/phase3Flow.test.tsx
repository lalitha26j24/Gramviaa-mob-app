import { fireEvent, render, screen } from '@testing-library/react-native';

import { INDIA_STATES } from '@/data/locations';
import { getTranslations } from '@/i18n/translations';
import { MAIN_TABS } from '@/navigation/tabs';
import {
  AssistantScreen,
  MyActivityScreen,
  OnboardingScreen,
  ProfileScreen,
  ReportIssuesScreen,
  ServicesScreen,
} from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 3 navigation, onboarding, and profile flows', () => {
  it('defines all six required main navigation tabs', () => {
    expect(MAIN_TABS.map((t) => t.key)).toEqual([
      'home',
      'services',
      'assistant',
      'report',
      'activity',
      'profile',
    ]);
    expect(INDIA_STATES.some((s) => s.id === 'tn' && s.supported)).toBe(true);
    expect(getTranslations('ta').nav.home).toBe('முகப்பு');
  });

  it('walks through the 3-screen onboarding and completes via Guest Access', async () => {
    const onComplete = jest.fn();
    await render(wrap(<OnboardingScreen onComplete={onComplete} />));

    expect(screen.getByText('Welcome to Gramvia')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Next'));

    expect(screen.getByText('Language & Readability')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Large'));
    await fireEvent.press(screen.getByLabelText('Next'));

    expect(screen.getByText('Select Your Location')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Coimbatore'));
    await fireEvent.press(screen.getByLabelText('Get Started'));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('allows guest access to Services, AI Assistant, and saving local drafts in Report Issues', async () => {
    await render(wrap(<ServicesScreen />));
    await fireEvent.press(screen.getByLabelText('Panchayat Guides'));
    expect(screen.getByText('Guest Access & Source Verification')).toBeTruthy();
    expect(screen.getByText('Gram Sabha and Citizen Participation')).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText('Search Panchayat Guides'), 'MGNREGA');
    expect(screen.getByText('MGNREGA Rural Employment')).toBeTruthy();

    await render(wrap(<AssistantScreen />));
    expect(screen.getByText('Honest Assistant Status')).toBeTruthy();
    await fireEvent.press(
      screen.getByLabelText('Does Gramvia store Aadhaar, OTP, or bank details?'),
    );
    expect(screen.getByText(/does not ask for or store Aadhaar numbers/i)).toBeTruthy();

    await render(wrap(<ReportIssuesScreen />));
    await fireEvent.changeText(screen.getByLabelText('Issue Title'), 'Streetlight fault');
    await fireEvent.changeText(
      screen.getByLabelText('Details & Landmark'),
      'Pole near East Street bus stop has been dark for three nights.',
    );
    await fireEvent.press(screen.getByLabelText('Save Draft Locally'));
    expect(screen.getByText('Draft Saved Locally')).toBeTruthy();

    await render(wrap(<MyActivityScreen />));
    expect(screen.getByText('No Fake Tracking Statuses')).toBeTruthy();
  });

  it('supports optional local registration, family assistance mode, and Tamil switch in Profile', async () => {
    await render(wrap(<ProfileScreen />));

    await fireEvent.press(screen.getByLabelText('Register Optional Local Profile'));
    await fireEvent.changeText(screen.getByLabelText('Full Name'), 'Kavitha S');
    await fireEvent.press(screen.getByLabelText('Save Local Profile'));
    expect(screen.getByText('Kavitha S')).toBeTruthy();

    await fireEvent.changeText(
      screen.getByLabelText('Person You Are Helping (Optional)'),
      'Mother',
    );
    await fireEvent.press(screen.getByLabelText('Enable Family Assistance Mode'));
    expect(screen.getByText('Family Assistance Mode active: Mother')).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('தமிழ் (Tamil)'));
    expect(screen.getByText('சுயவிவரம் மற்றும் அமைப்புகள்')).toBeTruthy();
  });
});
