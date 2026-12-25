export type TrackedRecordType = 'application' | 'complaint';

/**
 * Strict honesty distinction:
 * Gramvia currently has NO live official government portal sync.
 * All user-logged entries carry 'local_record' origin.
 */
export type RecordOrigin = 'local_record' | 'official_verified';

export type LocalProgressStage =
  'draft_prepared' | 'submitted_by_user' | 'awaiting_followup' | 'resolved_by_user';

export interface TimelineEntry {
  id: string;
  date: string; // YYYY-MM-DD
  stage: LocalProgressStage;
  note: string;
  origin: RecordOrigin;
}

export interface TrackedRecord {
  id: string;
  type: TrackedRecordType;
  title: string;
  authority: string;
  referenceNumber: string;
  origin: RecordOrigin;
  currentStage: LocalProgressStage;
  submittedDate?: string; // YYYY-MM-DD
  followUpDate?: string; // YYYY-MM-DD
  reminderEnabled: boolean;
  reminderNotificationId?: string;
  timeline: TimelineEntry[];
  officialPortalUrl?: string;
  createdAt: string; // YYYY-MM-DD
}

export interface ReminderEvaluation {
  status: 'overdue' | 'due_soon' | 'upcoming' | 'none';
  daysRemaining: number | null;
  label: string;
}

export interface ActivityHistoryItem {
  id: string;
  date: string;
  kind: 'issue_draft' | 'tracked_record' | 'prepared_letter' | 'recent_guide';
  title: string;
  subtitle: string;
  originLabel: string;
}
