import { fireEvent, render, screen } from '@testing-library/react-native';

import { AssistantScreen } from '@/screens';
import {
  detectAssistantIntent,
  generateAssistantReply,
  generateWelcomeMessage,
} from '@/services/aiAssistantService';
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

describe('Phase 12 Gramvia AI Assistant', () => {
  it('detects intents across English and Tamil queries', () => {
    expect(detectAssistantIntent('hello')).toBe('greeting');
    expect(detectAssistantIntent('Can I share my Aadhaar OTP?')).toBe('privacy_safety');
    expect(detectAssistantIntent('Documents checklist for house tax')).toBe('checklist');
    expect(detectAssistantIntent('Schemes for farmers')).toBe('scheme_recommend');
    expect(detectAssistantIntent('தெருவிளக்கு புகார்')).toBe('complaint_help');
    expect(detectAssistantIntent('Community Certificate')).toBe('service_explain');
  });

  it('returns grounded service explanations, scheme recommendations, checklists, and HTTPS references', () => {
    const welcome = generateWelcomeMessage();
    expect(welcome.role).toBe('assistant');
    expect(welcome.references?.every((r) => r.url.startsWith('https://'))).toBe(true);

    const schemeReply = generateAssistantReply('welfare schemes for farmers');
    expect(schemeReply.intent).toBe('scheme_recommend');
    expect(schemeReply.schemes && schemeReply.schemes.length).toBeGreaterThan(0);
    expect(schemeReply.references && schemeReply.references.length).toBeGreaterThan(0);

    const checklistReply = generateAssistantReply('documents for house ownership transfer');
    expect(checklistReply.checklist && checklistReply.checklist.length).toBeGreaterThan(0);
    expect(checklistReply.references?.[0].url).toMatch(/^https:\/\//);

    const fallbackReply = generateAssistantReply('xyzzy unknown non civic query');
    expect(fallbackReply.intent).toBe('fallback');
    expect(fallbackReply.text).toContain('verified match');
  });

  it('supports interactive chatting, quick prompts, scheme recommendations, and clearing chat in UI', async () => {
    await render(wrap(<AssistantScreen />));

    expect(screen.getByText('Honest Assistant Status')).toBeTruthy();
    expect(screen.getByText(/I am Gramvia Assistant/)).toBeTruthy();

    // Ask via quick prompt for farmer schemes
    await fireEvent.press(screen.getByRole('button', { name: 'Schemes for farmers' }));
    expect(screen.getByText('Recommended Welfare Schemes')).toBeTruthy();
    expect(screen.getByText('Recommended Schemes:')).toBeTruthy();

    // Ask via custom text input for Tamil property tax
    await fireEvent.changeText(
      screen.getByLabelText('Ask Gramvia Assistant'),
      'வீட்டு வரி பெயர் மாற்றம்',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Send Question' }));
    expect(screen.getAllByText(/Property Tax/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Generated Checklist:').length).toBeGreaterThanOrEqual(1);

    // Clear chat resets conversation to welcome message
    await fireEvent.press(screen.getByLabelText('Clear chat history'));
    expect(screen.getByText('1 message')).toBeTruthy();
  }, 15000);
});
