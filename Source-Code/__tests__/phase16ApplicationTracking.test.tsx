import { fireEvent, render, screen } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';

import { MyActivityScreen } from '@/screens';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';
import {
  appendTimelineUpdate,
  buildPersonalActivityHistory,
  evaluateFollowUpReminder,
  getOriginBadgeLabel,
} from '@/utils/tracking';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 16 Application Tracking, Reminders & Timelines', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('clearly distinguishes verified official status from local records', () => {
    expect(getOriginBadgeLabel('official_verified')).toBe('Verified Official Status');
    expect(getOriginBadgeLabel('local_record')).toBe('Local Record — Not Official Sync');
  });

  it('evaluates follow-up reminders accurately (overdue, due soon, upcoming, resolved)', () => {
    const refDate = new Date('2026-12-25T00:00:00Z');

    expect(evaluateFollowUpReminder('2026-12-20', 'submitted_by_user', refDate).status).toBe(
      'overdue',
    );
    expect(evaluateFollowUpReminder('2026-12-25', 'submitted_by_user', refDate).label).toBe(
      'Follow-up due today',
    );
    expect(evaluateFollowUpReminder('2027-01-05', 'submitted_by_user', refDate).status).toBe(
      'upcoming',
    );
    expect(evaluateFollowUpReminder('2026-12-20', 'resolved_by_user', refDate).status).toBe('none');
  });

  it('appends timeline updates and aggregates unified personal activity history', () => {
    const base = {
      id: 'trk-1',
      type: 'application' as const,
      title: 'Income Certificate',
      authority: 'TN e-Sevai',
      referenceNumber: 'TN-REV-1234',
      origin: 'local_record' as const,
      currentStage: 'submitted_by_user' as const,
      reminderEnabled: false,
      createdAt: '2026-12-24',
      timeline: [
        {
          id: 'tl-1',
          date: '2026-12-24',
          stage: 'submitted_by_user' as const,
          note: 'Submitted at e-Sevai centre',
          origin: 'local_record' as const,
        },
      ],
    };

    const updated = appendTimelineUpdate(base, 'awaiting_followup', 'Checked status', '2026-12-25');
    expect(updated.timeline).toHaveLength(2);
    expect(updated.currentStage).toBe('awaiting_followup');

    const history = buildPersonalActivityHistory({
      trackedRecords: [updated],
      issueDrafts: [
        { id: 'i1', title: 'Road repair', referenceId: 'GV-DRF-RD-1', createdAt: '2026-12-25' },
      ],
      preparedLetters: [{ id: 'l1', title: 'Water letter', savedAt: '2026-12-23' }],
      recentGuides: [{ guideId: 'g1', title: 'Gram Sabha', visitedAt: '2026-12-22' }],
    });
    expect(history).toHaveLength(4);
    expect(history[0].date).toBe('2026-12-25');
  });

  it('logs a personal tracking entry with reminder notification, updates timeline, and shows in History tab', async () => {
    await render(wrap(<MyActivityScreen />));

    // Switch to Tracking tab
    await fireEvent.press(screen.getByRole('button', { name: 'Tracking (0)' }));
    expect(screen.getByText('Local Records vs. Verified Official Status')).toBeTruthy();

    await fireEvent.changeText(
      screen.getByLabelText('Application / Complaint Title'),
      'Community Certificate Application',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Responsible Office / Portal'),
      'TN e-Sevai Centre',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Official Acknowledgment / Ref No. (Optional)'),
      'TN-ACK-2027-001',
    );
    await fireEvent.changeText(
      screen.getByLabelText('Follow-up Reminder Date (YYYY-MM-DD, Optional)'),
      '2027-02-15',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Save Tracking Entry & Reminder' }));

    expect(Notifications.requestPermissionsAsync).toHaveBeenCalledTimes(1);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Local Record — Not Official Sync')).toBeTruthy();
    expect(screen.getByText('Community Certificate Application')).toBeTruthy();
    expect(screen.getByText('Status Timeline (Local Log):')).toBeTruthy();

    // Add a follow-up timeline note
    await fireEvent.changeText(
      screen.getByLabelText('Add Follow-up Note'),
      'Spoke to VAO regarding verification.',
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Follow-up Noted' }));
    expect(screen.getByText('Spoke to VAO regarding verification.')).toBeTruthy();

    // Check unified History tab
    await fireEvent.press(screen.getByRole('button', { name: 'History (1)' }));
    expect(screen.getByText('Personal Activity History (1)')).toBeTruthy();
    expect(screen.getByText('Community Certificate Application')).toBeTruthy();
  }, 15000);
});
