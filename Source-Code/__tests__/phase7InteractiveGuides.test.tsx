import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Speech from 'expo-speech';

import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { InteractiveGuideScreen, ServicesScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { buildGuideNarrationText } from '@/utils/readAloud';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 7 Interactive Guides & Real-World Examples', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('includes all 10 required sections, scenarios, sample applications, rejection reasons, and walkthroughs', () => {
    expect(INTERACTIVE_GUIDES.length).toBeGreaterThanOrEqual(5);

    for (const guide of INTERACTIVE_GUIDES) {
      expect(guide.inSimpleWords.trim().length).toBeGreaterThan(0);
      expect(guide.whoCanApply.trim().length).toBeGreaterThan(0);
      expect(guide.requiredDocuments.length).toBeGreaterThan(0);
      expect(guide.stepByStepProcess.length).toBeGreaterThan(0);
      expect(guide.whereToApply.trim().length).toBeGreaterThan(0);
      expect(guide.expectedTimeline.note.trim().length).toBeGreaterThan(0);
      expect(guide.officialFees.note.trim().length).toBeGreaterThan(0);
      expect(guide.commonMistakes.length).toBeGreaterThan(0);
      expect(guide.whatHappensNext.trim().length).toBeGreaterThan(0);
      expect(guide.relatedService.officialPortalUrl).toMatch(/^https:\/\//);

      expect(guide.realLifeScenarios.length).toBeGreaterThan(0);
      expect(guide.sampleApplication.bodyLines.length).toBeGreaterThan(0);
      expect(guide.rejectionReasons.length).toBeGreaterThan(0);
      expect(guide.walkthroughSteps.length).toBeGreaterThanOrEqual(3);
      expect(guide.relatedGuideIds.length).toBeGreaterThan(0);

      const narration = buildGuideNarrationText(guide);
      expect(narration).toContain(guide.title);
    }
  });

  it('renders all 10 sections, runs walkthrough steps, and toggles read-aloud controls', async () => {
    await render(wrap(<InteractiveGuideScreen guideId="guide-house-ownership" />));

    expect(screen.getByText('1. In Simple Words')).toBeTruthy();
    expect(screen.getByText('2. Who Can Apply?')).toBeTruthy();
    expect(screen.getByText('3. Required Documents')).toBeTruthy();
    expect(screen.getByText('4. Step-by-Step Process')).toBeTruthy();
    expect(screen.getByText('5. Where to Apply?')).toBeTruthy();
    expect(screen.getByText('6. Expected Timeline')).toBeTruthy();
    expect(screen.getByText('7. Official Fees')).toBeTruthy();
    expect(screen.getByText('8. Common Mistakes')).toBeTruthy();
    expect(screen.getByText('9. What Happens Next?')).toBeTruthy();
    expect(screen.getByText('10. Related Service')).toBeTruthy();

    expect(screen.getByText('Real-Life Scenarios')).toBeTruthy();
    expect(screen.getByText('Sample Application')).toBeTruthy();
    expect(screen.getByText('Common Rejection Reasons')).toBeTruthy();
    expect(screen.getByText('Related Guide Suggestions')).toBeTruthy();

    // Interactive walkthrough navigation
    expect(screen.getByText('Check Tax Dues')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Next Step'));
    expect(screen.getByText('Confirm Ownership Basis')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Previous Step'));
    expect(screen.getByText('Check Tax Dues')).toBeTruthy();

    // Read-aloud start & stop
    await fireEvent.press(screen.getByLabelText('Read Aloud'));
    expect(Speech.speak).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByLabelText('Stop Read-Aloud'));
    expect(Speech.stop).toHaveBeenCalled();
  });

  it('shows empty state for an unknown guide ID', async () => {
    await render(wrap(<InteractiveGuideScreen guideId="unknown-guide" />));
    expect(screen.getAllByText('Guide not found').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Back to Services')).toBeTruthy();
  });

  it('lists interactive guides inside ServicesScreen', async () => {
    await render(wrap(<ServicesScreen />));
    await fireEvent.press(screen.getByRole('button', { name: 'Interactive Guides' }));
    expect(screen.getByText('Interactive Step-by-Step Guides')).toBeTruthy();
    expect(screen.getByText('Property Tax Name Transfer (House Ownership Change)')).toBeTruthy();
  });
});
