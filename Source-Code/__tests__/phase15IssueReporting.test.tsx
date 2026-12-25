import { fireEvent, render, screen } from '@testing-library/react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

import { ISSUE_CATEGORIES } from '@/data/services';
import { MyActivityScreen, ReportIssuesScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { formatCoordinates, generateLocalDraftReferenceId } from '@/utils/issueReporting';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 15 Village Issue Reporting', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('includes all 6 required issue categories and generates distinct local draft reference IDs', () => {
    const keys = ISSUE_CATEGORIES.map((c) => c.key);
    expect(keys).toContain('roads');
    expect(keys).toContain('drinking_water');
    expect(keys).toContain('drainage');
    expect(keys).toContain('streetlights');
    expect(keys).toContain('garbage');
    expect(keys).toContain('infrastructure');

    const refId = generateLocalDraftReferenceId('roads', new Date('2026-12-25T10:00:00Z'), '4321');
    expect(refId).toBe('GV-DRF-RD-20261225-4321');
    expect(formatCoordinates({ latitude: 10.0308, longitude: 78.3402, accuracyMeters: 12 })).toBe(
      '10.03080, 78.34020 (±12m)',
    );
  });

  it('attaches photo and GPS with explicit permissions, saves draft with local reference ID, and lists it in My Activity', async () => {
    await render(
      wrap(
        <>
          <ReportIssuesScreen />
          <MyActivityScreen />
        </>,
      ),
    );

    // Select Garbage category
    await fireEvent.press(screen.getByRole('button', { name: 'Garbage' }));
    await fireEvent.changeText(
      screen.getByLabelText('Issue Title'),
      'Overflowing bin at bus stand',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Details & Landmark'),
      'Garbage has not been cleared near the main bus stand for 4 days.',
    );

    // Attach photo via camera
    await fireEvent.press(screen.getByRole('button', { name: 'Take Photo' }));
    expect(ImagePicker.requestCameraPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Attached issue photo 1')).toBeTruthy();

    // Attach GPS coordinates
    await fireEvent.press(screen.getByRole('button', { name: 'Use Current GPS Location' }));
    expect(Location.requestForegroundPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/10\.03080, 78\.34020/)).toBeTruthy();

    // Save draft locally
    await fireEvent.press(screen.getByRole('button', { name: 'Save Draft Locally' }));
    expect(screen.getByText('Draft Saved Locally')).toBeTruthy();
    expect(screen.getAllByText(/GV-DRF-GB-/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Overflowing bin at bus stand')).toBeTruthy();
  }, 15000);
});
