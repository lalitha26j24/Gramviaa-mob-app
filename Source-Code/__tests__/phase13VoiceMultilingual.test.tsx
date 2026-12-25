import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Speech from 'expo-speech';

import { getSpeechLocale, getTranslations } from '@/i18n/translations';
import { VoiceAssistanceScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { getSearchSuggestions, runSmartSearch } from '@/utils/smartSearchEngine';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 13 Voice & Multilingual Assistance (EN, TA, HI)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('provides English, Tamil, and Hindi translations and speech locales', () => {
    expect(getSpeechLocale('en')).toBe('en-IN');
    expect(getSpeechLocale('ta')).toBe('ta-IN');
    expect(getSpeechLocale('hi')).toBe('hi-IN');

    expect(getTranslations('en').nav.home).toBe('Home');
    expect(getTranslations('ta').nav.home).toBe('முகப்பு');
    expect(getTranslations('hi').nav.home).toBe('होम');
  });

  it('resolves Hindi synonyms and suggestions in Smart Search', () => {
    const hindiWater = runSmartSearch('पेयजल');
    expect(hindiWater.some((r) => r.title.toLowerCase().includes('water'))).toBe(true);

    const hindiGramSabha = runSmartSearch('ग्राम सभा');
    expect(hindiGramSabha.some((r) => r.title.toLowerCase().includes('gram sabha'))).toBe(true);

    const hiSuggestions = getSearchSuggestions('', 'hi');
    expect(hiSuggestions[0].language).toBe('hi');
  });

  it('switches language to Hindi, triggers TTS with selected speed, and performs voice search lookup', async () => {
    await render(wrap(<VoiceAssistanceScreen />));

    expect(screen.getByText('Multilingual & Voice Assistance')).toBeTruthy();

    // Switch to Hindi
    await fireEvent.press(screen.getByRole('button', { name: 'हिन्दी (Hindi)' }));
    expect(screen.getByText('Active speech locale: hi-IN')).toBeTruthy();

    // Adjust reading speed & play TTS
    await fireEvent.press(screen.getByRole('button', { name: 'Slow (0.8x)' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Play Text-to-Speech' }));
    expect(Speech.speak).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ language: 'hi-IN', rate: 0.8 }),
    );

    // Stop speech
    await fireEvent.press(screen.getByRole('button', { name: 'Stop Speaking' }));
    expect(Speech.stop).toHaveBeenCalled();

    // Tap Hindi spoken sample phrase to trigger instant voice search
    await fireEvent.press(screen.getByRole('button', { name: 'HI: “मनरेगा”' }));
    expect(screen.getByText('Instant Voice Search Matches:')).toBeTruthy();
    expect(screen.getAllByText(/MGNREGA/i).length).toBeGreaterThanOrEqual(1);
  }, 15000);
});
