import { fireEvent, render, screen } from '@testing-library/react-native';

import { PUBLIC_DEVELOPMENT_SOURCES } from '@/data/development';
import { VillageDevelopmentScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import { filterDevelopmentSources, validateDevelopmentSources } from '@/utils/development';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 18 Village Development Explorer & Gram Sabha Companion', () => {
  it('validates all public development sources use HTTPS official URLs and ISO dates', () => {
    const result = validateDevelopmentSources(PUBLIC_DEVELOPMENT_SOURCES);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(result.totalCount).toBeGreaterThanOrEqual(7);
  });

  it('filters public development sources by sector and keyword', () => {
    const water = filterDevelopmentSources(PUBLIC_DEVELOPMENT_SOURCES, '', 'water_sanitation');
    expect(water.length).toBeGreaterThanOrEqual(2);
    expect(water.every((s) => s.sector === 'water_sanitation')).toBe(true);

    const gpdp = filterDevelopmentSources(PUBLIC_DEVELOPMENT_SOURCES, 'participatory', 'all');
    expect(gpdp.some((s) => s.id === 'dev-src-gpdp')).toBe(true);
  });

  it('switches to Gram Sabha Companion, prepares question and suggestion, and deletes note', async () => {
    await render(wrap(<VillageDevelopmentScreen />));

    expect(screen.getByText('Verified Public Transparency Portals')).toBeTruthy();
    expect(screen.getByText('Gram Panchayat Development Plan (GPDP)')).toBeTruthy();

    // Filter to Water & Sanitation
    await fireEvent.press(screen.getByRole('button', { name: 'Water & Sanitation' }));
    expect(screen.getByText('Rural Drinking Water Supply (Jal Jeevan Mission)')).toBeTruthy();

    // Switch to Gram Sabha Companion
    await fireEvent.press(screen.getByRole('button', { name: 'Gram Sabha Companion' }));
    expect(screen.getByText('1. Meeting Awareness')).toBeTruthy();

    // Save a question
    await fireEvent.press(screen.getByRole('button', { name: 'Streetlights' }));
    await fireEvent.changeText(
      screen.getByLabelText('Ward / Street / Landmark (Optional)'),
      'Ward 3',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Your Gram Sabha Question'),
      'When will the Ward 3 streetlights be repaired?',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Question Locally' }));
    expect(screen.getByText('3. My Gram Sabha Notes (1)')).toBeTruthy();
    expect(screen.getByText('When will the Ward 3 streetlights be repaired?')).toBeTruthy();

    // Save a citizen suggestion
    await fireEvent.press(screen.getByRole('button', { name: 'Citizen Suggestion' }));
    await fireEvent.changeText(
      screen.getByLabelText('Your Village Improvement Suggestion'),
      'Install rainwater harvesting pit near the school.',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Suggestion Locally' }));
    expect(screen.getByText('3. My Gram Sabha Notes (2)')).toBeTruthy();

    // Delete first note
    await fireEvent.press(screen.getAllByRole('button', { name: 'Delete Note' })[0]);
    expect(screen.getByText('3. My Gram Sabha Notes (1)')).toBeTruthy();
  });
});
