import { fireEvent, render, screen } from '@testing-library/react-native';

import { OfflineFamilyScreen } from '@/screens';
import { attemptSyncWithBackend, createSyncQueueItem } from '@/services/offlineSyncService';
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

describe('Phase 20 Offline & Family Mode', () => {
  it('handles honest sync attempts for local-only mode, backend failure, and HTTP 200 success', async () => {
    const queue = [createSyncQueueItem('guide', 'Saved Gram Sabha guide', 'save')];

    // No backend configured => remains pending_local
    const localOnly = await attemptSyncWithBackend(queue, { apiBaseUrl: '' });
    expect(localOnly.meta.mode).toBe('offline_local_only');
    expect(localOnly.updatedQueue[0].status).toBe('pending_local');

    // Unreachable backend => marks failed_offline honestly
    const offlineFail = await attemptSyncWithBackend(queue, {
      apiBaseUrl: 'https://example.invalid/api',
      fetchFn: jest.fn(async () => {
        throw new Error('Network error');
      }) as unknown as typeof fetch,
    });
    expect(offlineFail.meta.mode).toBe('offline_local_only');
    expect(offlineFail.updatedQueue[0].status).toBe('failed_offline');

    // Successful HTTP 200 response => marks synced
    const synced = await attemptSyncWithBackend(queue, {
      apiBaseUrl: 'https://example.org/api/v1',
      fetchFn: jest.fn(async () => ({ ok: true, status: 200 })) as unknown as typeof fetch,
    });
    expect(synced.meta.mode).toBe('backend_connected');
    expect(synced.updatedQueue[0].status).toBe('synced');
    expect(synced.meta.lastSyncedAt).toBeTruthy();
  });

  it('adds and switches separate family profiles, manages offline vault, and checks honest sync UI', async () => {
    await render(wrap(<OfflineFamilyScreen />));

    expect(screen.getByText('Offline & Family Mode')).toBeTruthy();
    expect(screen.getByText('Primary Citizen')).toBeTruthy();

    // Add a separate family member profile
    await fireEvent.changeText(screen.getByLabelText('Member Name'), 'Amma');
    await fireEvent.press(screen.getByRole('button', { name: 'Add Family Profile' }));
    expect(screen.getByText('Amma')).toBeTruthy();

    // Switch active profile to Amma
    await fireEvent.press(screen.getByRole('button', { name: 'Switch to Amma' }));
    expect(screen.getByText(/Active Profile: Amma/)).toBeTruthy();

    // Open Offline Vault and save a guide & scheme for Amma
    await fireEvent.press(screen.getByRole('button', { name: 'Offline Vault' }));
    expect(screen.getByText('Offline Guides (0)')).toBeTruthy();
    await fireEvent.press(screen.getAllByRole('button', { name: 'Save Guide Offline' })[0]);
    expect(screen.getByText('Offline Guides (1)')).toBeTruthy();
    await fireEvent.press(screen.getAllByRole('button', { name: 'Save Scheme' })[0]);
    expect(screen.getByText('Saved Schemes (1)')).toBeTruthy();

    // Check checklist item
    await fireEvent.press(screen.getByLabelText('Recent passport-size photograph'));

    // Check Sync tab
    await fireEvent.press(screen.getByRole('button', { name: 'Sync (3)' }));
    expect(screen.getByText('Synchronization Status')).toBeTruthy();
    expect(screen.getByText('Local Sync Queue (3)')).toBeTruthy();
  });
});
