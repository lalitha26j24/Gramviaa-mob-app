import {
  ActivityHistoryItem,
  LocalProgressStage,
  RecordOrigin,
  ReminderEvaluation,
  TrackedRecord,
} from '@/types/tracking';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const LOCAL_STAGE_LABELS: Record<LocalProgressStage, string> = {
  draft_prepared: 'Draft Prepared (Local)',
  submitted_by_user: 'Submitted Externally (User Logged)',
  awaiting_followup: 'Follow-up Noted (Local)',
  resolved_by_user: 'Marked Closed (User Noted)',
};

export function getOriginBadgeLabel(origin: RecordOrigin): string {
  return origin === 'official_verified'
    ? 'Verified Official Status'
    : 'Local Record — Not Official Sync';
}

export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime());
}

export function evaluateFollowUpReminder(
  followUpDate: string | undefined,
  currentStage: LocalProgressStage,
  referenceDate: Date = new Date(),
): ReminderEvaluation {
  if (!followUpDate || currentStage === 'resolved_by_user' || !isValidIsoDate(followUpDate)) {
    return { status: 'none', daysRemaining: null, label: 'No active follow-up' };
  }

  const refUtc = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate(),
  );
  const dueUtc = new Date(`${followUpDate}T00:00:00Z`).getTime();
  const days = Math.round((dueUtc - refUtc) / MS_PER_DAY);

  if (days < 0) {
    return {
      status: 'overdue',
      daysRemaining: days,
      label: `Follow-up overdue (${Math.abs(days)}d ago)`,
    };
  }
  if (days <= 3) {
    return {
      status: 'due_soon',
      daysRemaining: days,
      label: days === 0 ? 'Follow-up due today' : `Due in ${days} day${days === 1 ? '' : 's'}`,
    };
  }
  return {
    status: 'upcoming',
    daysRemaining: days,
    label: `Follow-up in ${days} days`,
  };
}

export function appendTimelineUpdate(
  record: TrackedRecord,
  stage: LocalProgressStage,
  note: string,
  date: string = new Date().toISOString().slice(0, 10),
): TrackedRecord {
  return {
    ...record,
    currentStage: stage,
    timeline: [
      ...record.timeline,
      {
        id: `tl-${Date.now()}-${record.timeline.length}`,
        date,
        stage,
        note: note.trim() || LOCAL_STAGE_LABELS[stage],
        origin: 'local_record',
      },
    ],
  };
}

export function buildPersonalActivityHistory(input: {
  trackedRecords: TrackedRecord[];
  issueDrafts: { id: string; title: string; referenceId?: string; createdAt: string }[];
  recentGuides: { guideId: string; title: string; visitedAt: string }[];
  preparedLetters: { id: string; title: string; savedAt: string }[];
}): ActivityHistoryItem[] {
  const items: ActivityHistoryItem[] = [];

  for (const rec of input.trackedRecords) {
    items.push({
      id: `act-trk-${rec.id}`,
      date: rec.createdAt,
      kind: 'tracked_record',
      title: rec.title,
      subtitle: `${rec.referenceNumber ? `Ref: ${rec.referenceNumber} • ` : ''}${rec.authority}`,
      originLabel: getOriginBadgeLabel(rec.origin),
    });
  }

  for (const draft of input.issueDrafts) {
    items.push({
      id: `act-iss-${draft.id}`,
      date: draft.createdAt,
      kind: 'issue_draft',
      title: draft.title,
      subtitle: draft.referenceId ? `Local Draft Ref: ${draft.referenceId}` : 'Local issue draft',
      originLabel: 'Local Draft — Not Submitted',
    });
  }

  for (const letter of input.preparedLetters) {
    items.push({
      id: `act-ltr-${letter.id}`,
      date: letter.savedAt,
      kind: 'prepared_letter',
      title: letter.title,
      subtitle: 'Saved application/complaint letter draft',
      originLabel: 'Local Draft — Not Submitted',
    });
  }

  for (const guide of input.recentGuides) {
    items.push({
      id: `act-gde-${guide.guideId}`,
      date: guide.visitedAt,
      kind: 'recent_guide',
      title: guide.title,
      subtitle: 'Viewed Panchayat / service guide',
      originLabel: 'Guidance Viewed',
    });
  }

  return items.sort((a, b) => b.date.localeCompare(a.date));
}
