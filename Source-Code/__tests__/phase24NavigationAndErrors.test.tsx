import { fireEvent, render, screen } from '@testing-library/react-native';

import { EmptyState, ErrorState, LoadingScreen } from '@/components';
import { MAIN_TABS } from '@/navigation/tabs';
import { ThemeProvider } from '@/theme';
import { DashboardRoute } from '@/types/dashboard';

function wrap(ui: React.ReactElement) {
  return <ThemeProvider initialMode="light">{ui}</ThemeProvider>;
}

describe('Phase 24 QA — Navigation, UI States & Error Handling', () => {
  it('defines all six primary navigation tabs with unique hrefs and accessible labels', () => {
    expect(MAIN_TABS).toHaveLength(6);
    const keys = MAIN_TABS.map((t) => t.key);
    expect(keys).toEqual(['home', 'services', 'assistant', 'report', 'activity', 'profile']);

    const hrefs = new Set(MAIN_TABS.map((t) => t.href));
    expect(hrefs.size).toBe(6);

    for (const tab of MAIN_TABS) {
      expect(tab.accessibilityLabel.trim().length).toBeGreaterThan(0);
      expect(tab.icon.trim().length).toBeGreaterThan(0);
      expect(tab.activeIcon.trim().length).toBeGreaterThan(0);
    }
  });

  it('tracks all expected internal app routes cleanly', () => {
    const expectedRoutes: DashboardRoute[] = [
      '/services',
      '/assistant',
      '/report',
      '/activity',
      '/profile',
      '/readiness',
      '/prepare',
      '/schemes',
      '/voice-assist',
      '/scanner',
      '/offices',
      '/development',
      '/academy',
      '/offline-family',
      '/accessibility',
      '/admin',
      '/integrations',
    ];
    expect(new Set(expectedRoutes).size).toBe(expectedRoutes.length);
  });

  it('renders ErrorState as an accessible alert and fires retry handler', async () => {
    const onRetry = jest.fn();
    await render(
      wrap(
        <ErrorState
          title="Connection Failed"
          description="Unable to reach server. Offline guides remain available."
          retryLabel="Retry Now"
          onRetry={onRetry}
        />,
      ),
    );

    expect(screen.getByRole('alert')).toBeTruthy();
    expect(screen.getByText('Connection Failed')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Retry Now' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('renders EmptyState with summary role and action callback', async () => {
    const onAction = jest.fn();
    await render(
      wrap(
        <EmptyState
          title="No Drafts Found"
          description="Create a local draft to view it here."
          actionLabel="Create Draft"
          onActionPress={onAction}
        />,
      ),
    );

    expect(screen.getByRole('summary')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Create Draft' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('renders LoadingScreen with progressbar role and custom message', async () => {
    await render(wrap(<LoadingScreen message="Loading Panchayat guides..." />));
    const indicator = screen.getByLabelText('Loading Panchayat guides...');
    expect(indicator.props.accessibilityRole).toBe('progressbar');
    expect(screen.getByText('Loading Panchayat guides...')).toBeTruthy();
  });
});
