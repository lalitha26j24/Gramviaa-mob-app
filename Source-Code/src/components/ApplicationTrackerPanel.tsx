import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { cancelScheduledReminder, scheduleFollowUpReminder } from '@/services/notificationService';
import { useTheme } from '@/theme';
import { LocalProgressStage, TrackedRecord, TrackedRecordType } from '@/types/tracking';
import { openExternalUrl } from '@/utils/links';
import {
  appendTimelineUpdate,
  evaluateFollowUpReminder,
  getOriginBadgeLabel,
  isValidIsoDate,
  LOCAL_STAGE_LABELS,
} from '@/utils/tracking';

export interface ApplicationTrackerPanelProps {
  records: TrackedRecord[];
  onChangeRecords: (next: TrackedRecord[]) => void;
}

const STAGE_ACTIONS: { stage: LocalProgressStage; label: string }[] = [
  { stage: 'submitted_by_user', label: 'Submitted Externally' },
  { stage: 'awaiting_followup', label: 'Follow-up Noted' },
  { stage: 'resolved_by_user', label: 'Mark Closed' },
];

export function ApplicationTrackerPanel({
  records,
  onChangeRecords,
}: ApplicationTrackerPanelProps) {
  const { theme } = useTheme();
  const [type, setType] = useState<TrackedRecordType>('application');
  const [title, setTitle] = useState('');
  const [authority, setAuthority] = useState('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [updateNotes, setUpdateNotes] = useState<Record<string, string>>({});

  const handleAddRecord = async () => {
    if (title.trim().length < 3) {
      setErrorText('Enter a clear title (at least 3 characters).');
      return;
    }
    if (followUpDate.trim() && !isValidIsoDate(followUpDate.trim())) {
      setErrorText('Follow-up date must be in YYYY-MM-DD format (e.g., 2027-01-10).');
      return;
    }

    setErrorText('');
    const today = new Date().toISOString().slice(0, 10);
    const cleanDate = followUpDate.trim() || undefined;
    let notificationId: string | undefined;
    let reminderEnabled = false;
    let notice = 'Personal local tracking record added.';

    if (cleanDate) {
      const notifRes = await scheduleFollowUpReminder(title.trim(), cleanDate);
      notice = `${notice} ${notifRes.message}`;
      if (notifRes.ok && notifRes.notificationId) {
        notificationId = notifRes.notificationId;
        reminderEnabled = true;
      }
    }

    const newRecord: TrackedRecord = {
      id: `trk-${Date.now()}`,
      type,
      title: title.trim(),
      authority: authority.trim() || 'Confirm responsible office',
      referenceNumber: referenceNumber.trim(),
      origin: 'local_record',
      currentStage: referenceNumber.trim() ? 'submitted_by_user' : 'draft_prepared',
      submittedDate: referenceNumber.trim() ? today : undefined,
      followUpDate: cleanDate,
      reminderEnabled,
      reminderNotificationId: notificationId,
      createdAt: today,
      officialPortalUrl:
        type === 'complaint' ? 'https://cmhelpline.tnega.org/' : 'https://www.tnesevai.tn.gov.in/',
      timeline: [
        {
          id: `tl-init-${Date.now()}`,
          date: today,
          stage: referenceNumber.trim() ? 'submitted_by_user' : 'draft_prepared',
          note: referenceNumber.trim()
            ? `User logged external acknowledgment ref: ${referenceNumber.trim()}`
            : 'Created personal local tracking entry.',
          origin: 'local_record',
        },
      ],
    };

    onChangeRecords([newRecord, ...records]);
    setTitle('');
    setAuthority('');
    setReferenceNumber('');
    setFollowUpDate('');
    setStatusMessage(notice);
  };

  const handleStageUpdate = (record: TrackedRecord, stage: LocalProgressStage) => {
    const note = updateNotes[record.id] ?? '';
    const updated = appendTimelineUpdate(record, stage, note);
    onChangeRecords(records.map((item) => (item.id === record.id ? updated : item)));
    setUpdateNotes((prev) => ({ ...prev, [record.id]: '' }));
    setStatusMessage(`Timeline updated for “${record.title}” (local record only).`);
  };

  const handleDelete = async (record: TrackedRecord) => {
    await cancelScheduledReminder(record.reminderNotificationId);
    onChangeRecords(records.filter((item) => item.id !== record.id));
    setStatusMessage('Local tracking record deleted.');
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="warning"
        icon="shield-outline"
        title="Local Records vs. Verified Official Status"
        message="Gramvia currently has NO live connection to government tracking portals. Entries below are strictly personal local records logged by you — always verify official status directly on the government portal."
      />

      {/* Add Personal Tracking Record */}
      <SectionHeader
        title="Log Personal Tracking Entry"
        subtitle="Track an application or complaint you submitted elsewhere"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <AppButton
            label="Application"
            size="sm"
            variant={type === 'application' ? 'primary' : 'outline'}
            onPress={() => setType('application')}
          />
          <AppButton
            label="Complaint"
            size="sm"
            variant={type === 'complaint' ? 'secondary' : 'outline'}
            onPress={() => setType('complaint')}
          />
        </View>
        <AppInput
          label="Application / Complaint Title"
          placeholder="e.g., Community Certificate or Water Leak"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errorText) setErrorText('');
          }}
          required
        />
        <AppInput
          label="Responsible Office / Portal"
          placeholder="e.g., TN e-Sevai / Taluk Office / Panchayat"
          value={authority}
          onChangeText={setAuthority}
        />
        <AppInput
          label="Official Acknowledgment / Ref No. (Optional)"
          placeholder="Enter only the reference number you received"
          value={referenceNumber}
          onChangeText={setReferenceNumber}
        />
        <AppInput
          label="Follow-up Reminder Date (YYYY-MM-DD, Optional)"
          placeholder="e.g., 2027-01-10"
          value={followUpDate}
          onChangeText={(text) => {
            setFollowUpDate(text);
            if (errorText) setErrorText('');
          }}
          errorText={errorText || undefined}
          helperText="Sets a local reminder notification when permitted on this device."
        />
        <AppButton
          label="Save Tracking Entry & Reminder"
          leftIcon="notifications-outline"
          onPress={() => {
            void handleAddRecord();
          }}
          fullWidth
        />
        {statusMessage ? (
          <InfoCallout variant="info" title="Tracker Status" message={statusMessage} />
        ) : null}
      </AppCard>

      {/* Tracked Records List with Timelines */}
      <SectionHeader
        title={`Tracked Personal Records (${records.length})`}
        subtitle="Each card shows origin badge, follow-up alert, and timeline"
      />
      {records.length === 0 ? (
        <EmptyState
          title="No tracked records yet"
          description="Log an application or complaint above to track follow-up dates, reminders, and your personal status timeline."
        />
      ) : (
        <View style={styles.list}>
          {records.map((rec) => {
            const reminder = evaluateFollowUpReminder(rec.followUpDate, rec.currentStage);
            const reminderVariant =
              reminder.status === 'overdue'
                ? 'error'
                : reminder.status === 'due_soon'
                  ? 'warning'
                  : 'info';

            return (
              <AppCard key={rec.id} variant="elevated">
                <View style={styles.chipRow}>
                  <StatusBadge
                    label={getOriginBadgeLabel(rec.origin)}
                    variant={rec.origin === 'official_verified' ? 'success' : 'warning'}
                    icon={
                      rec.origin === 'official_verified'
                        ? 'checkmark-circle'
                        : 'phone-portrait-outline'
                    }
                  />
                  <StatusBadge
                    label={rec.type === 'complaint' ? 'Complaint' : 'Application'}
                    variant="info"
                  />
                </View>

                <AppText variant="h3" color="brand">
                  {rec.title}
                </AppText>
                <AppText variant="caption" color="secondary">
                  Office: {rec.authority}
                  {rec.referenceNumber ? ` • Ref: ${rec.referenceNumber}` : ''}
                </AppText>
                <AppText variant="caption" color="primary">
                  Current Note: {LOCAL_STAGE_LABELS[rec.currentStage]}
                </AppText>

                {reminder.status !== 'none' ? (
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={reminder.label}
                      variant={reminderVariant}
                      icon="alarm-outline"
                    />
                    {rec.reminderEnabled ? (
                      <StatusBadge label="Alert Scheduled" variant="success" />
                    ) : null}
                  </View>
                ) : null}

                {/* Status Timeline */}
                <View
                  style={[
                    styles.timelineBox,
                    {
                      borderLeftColor: theme.colors.borderStrong,
                      paddingLeft: theme.spacing.md,
                    },
                  ]}
                >
                  <AppText variant="label" color="primary">
                    Status Timeline (Local Log):
                  </AppText>
                  {rec.timeline.map((step) => (
                    <View key={step.id} style={styles.timelineItem}>
                      <AppText variant="caption" color="brand">
                        • {step.date} — {LOCAL_STAGE_LABELS[step.stage]}
                      </AppText>
                      <AppText variant="caption" color="secondary">
                        {step.note}
                      </AppText>
                    </View>
                  ))}
                </View>

                {/* Append Update */}
                <AppInput
                  label="Add Follow-up Note"
                  placeholder="e.g., Called office; asked to check next week"
                  value={updateNotes[rec.id] ?? ''}
                  onChangeText={(text) => setUpdateNotes((prev) => ({ ...prev, [rec.id]: text }))}
                />
                <View style={styles.chipRow}>
                  {STAGE_ACTIONS.map((act) => (
                    <AppButton
                      key={act.stage}
                      label={act.label}
                      size="sm"
                      variant={rec.currentStage === act.stage ? 'secondary' : 'outline'}
                      onPress={() => handleStageUpdate(rec, act.stage)}
                    />
                  ))}
                </View>

                <View style={styles.chipRow}>
                  {rec.officialPortalUrl ? (
                    <AppButton
                      label="Verify on Official Portal"
                      size="sm"
                      variant="primary"
                      leftIcon="open-outline"
                      onPress={() => openExternalUrl(rec.officialPortalUrl!)}
                    />
                  ) : null}
                  <AppButton
                    label="Delete Entry"
                    size="sm"
                    variant="ghost"
                    leftIcon="trash-outline"
                    onPress={() => {
                      void handleDelete(rec);
                    }}
                  />
                </View>
              </AppCard>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 12,
  },
  timelineBox: {
    borderLeftWidth: 2,
    gap: 6,
    marginVertical: 4,
  },
  timelineItem: {
    gap: 2,
  },
});
