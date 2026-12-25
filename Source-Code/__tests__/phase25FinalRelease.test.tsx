import { fireEvent, render, screen } from '@testing-library/react-native';

import appJson from '../app.json';
import easJson from '../eas.json';

import { CitizenFeedbackCard } from '@/components/CitizenFeedbackCard';
import { APP_CONFIG } from '@/constants/appConfig';
import { ReportIssuesScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { IssueDraft } from '@/types';
import { findSimilarLocalDrafts } from '@/utils/duplicateComplaintDetector';
import { buildSmartRecommendations } from '@/utils/recommendations';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 25 Final Release & Additional Product Advantages', () => {
  it('validates release metadata and EAS Android APK/AAB build configuration', () => {
    expect(APP_CONFIG.phase).toBe(25);
    expect(APP_CONFIG.packageId).toBe('com.gramvia.app');
    expect(appJson.expo.android.package).toBe('com.gramvia.app');
    expect(appJson.expo.android.versionCode).toBeGreaterThanOrEqual(1);
    expect(appJson.expo.version).toBe('1.0.0');
    expect(easJson.build.preview.android.buildType).toBe('apk');
    expect(easJson.build.production.android.buildType).toBe('app-bundle');
  });

  it('detects duplicate local complaint drafts privately without false positives', () => {
    const existing: IssueDraft[] = [
      {
        id: 'd1',
        referenceId: 'GV-DRF-WT-20261225-1001',
        category: 'drinking_water',
        title: 'Broken drinking water pipe leakage',
        description: 'Main drinking water pipeline leaking heavily near Panchayat school.',
        landmark: 'Panchayat school',
        locationLabel: 'Sample Panchayat',
        createdAt: '2026-12-25T08:00:00Z',
        status: 'draft_local',
      },
    ];

    const duplicate = findSimilarLocalDrafts(
      {
        category: 'drinking_water',
        title: 'Drinking water pipe leaking',
        description: 'Heavy leakage from main drinking water pipeline near school.',
        landmark: 'Panchayat school',
      },
      existing,
    );
    expect(duplicate).toHaveLength(1);
    expect(duplicate[0].similarityScore).toBeGreaterThanOrEqual(50);

    const unrelated = findSimilarLocalDrafts(
      {
        category: 'streetlights',
        title: 'Pole bulb fused at bus stop',
        description: 'Evening light not working next to milk booth.',
      },
      existing,
    );
    expect(unrelated).toHaveLength(0);
  });

  it('builds personalized on-device smart recommendations', () => {
    const recs = buildSmartRecommendations({
      recentGuides: [
        { guideId: 'property-tax', title: 'Property Tax', visitedAt: '2026-12-25T00:00:00Z' },
      ],
      issueDrafts: [
        {
          id: 'd1',
          category: 'roads',
          title: 'Pothole near bridge',
          description: 'Road damaged after rain.',
          locationLabel: 'Sample Panchayat',
          createdAt: '2026-12-25T00:00:00Z',
          status: 'draft_local',
        },
      ],
      hasUncheckedChecklist: true,
    });

    expect(recs).toHaveLength(3);
    expect(recs.map((r) => r.route)).toEqual(['/readiness', '/activity', '/prepare']);
  });

  it('validates and saves citizen feedback while blocking Aadhaar/OTP data', async () => {
    await render(wrap(<CitizenFeedbackCard />));

    await fireEvent.changeText(
      screen.getByLabelText('Your Feedback'),
      'Please verify my Aadhaar 1234 5678 9012',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Citizen Feedback' }));
    expect(
      screen.getByText('Please remove Aadhaar, OTP, or banking details before saving feedback.'),
    ).toBeTruthy();

    await fireEvent.changeText(
      screen.getByLabelText('Your Feedback'),
      'Add clearer water tap renewal notes in Tamil.',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Citizen Feedback' }));
    expect(screen.getByText('Feedback Recorded')).toBeTruthy();
  });

  it('warns citizens privately in ReportIssuesScreen when drafting a similar complaint', async () => {
    await render(wrap(<ReportIssuesScreen />));

    await fireEvent.changeText(screen.getByLabelText('Issue Title'), 'Streetlight pole fused');
    await fireEvent.changeText(
      screen.getByLabelText('Details & Landmark'),
      'Streetlight lamp completely dark near east junction bus stop.',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Draft Locally' }));
    expect(screen.getByText('Draft Saved Locally')).toBeTruthy();

    // Begin typing a very similar second draft
    await fireEvent.changeText(screen.getByLabelText('Issue Title'), 'Streetlight pole fused');
    await fireEvent.changeText(
      screen.getByLabelText('Details & Landmark'),
      'Streetlight lamp dark near east junction bus stop.',
    );
    expect(screen.getByText('Similar Local Draft Detected (Private Check)')).toBeTruthy();
  });
});
