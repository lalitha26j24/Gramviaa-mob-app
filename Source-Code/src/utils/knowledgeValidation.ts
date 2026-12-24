import {
  ContentFreshnessResult,
  KnowledgeCategory,
  KnowledgeValidationResult,
  PanchayatKnowledgeEntry,
} from '@/types/knowledge';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const HTTPS_URL_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const EXPIRY_WARNING_BUFFER_DAYS = 15;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategory | 'all', string> = {
  all: 'All Topics',
  participation_rights: 'Participation & Rights',
  certificates_taxes: 'Certificates & Taxes',
  basic_services: 'Basic Services',
  schemes_planning: 'Schemes & Planning',
  complaints: 'Complaints',
};

function parseUtcDate(dateStr: string): Date | null {
  if (!ISO_DATE_PATTERN.test(dateStr)) {
    return null;
  }
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return parsed;
}

export function getContentFreshness(
  entry: PanchayatKnowledgeEntry,
  referenceDate: Date = new Date(),
): ContentFreshnessResult {
  const verifiedDate = parseUtcDate(entry.lastVerifiedDate);
  if (!verifiedDate) {
    return {
      daysSinceVerified: -1,
      isExpired: true,
      isExpiringSoon: false,
      effectiveStatus: 'expired',
      warningMessage:
        'Verification date is invalid or missing. Confirm details directly at your local office or official portal.',
      badgeLabel: 'Date Invalid',
    };
  }

  const refUtc = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate(),
  );
  const diffDays = Math.max(0, Math.floor((refUtc - verifiedDate.getTime()) / MS_PER_DAY));
  const cycle = Math.max(1, entry.sourceVerification.reviewCycleDays);

  if (diffDays >= cycle) {
    return {
      daysSinceVerified: diffDays,
      isExpired: true,
      isExpiringSoon: false,
      effectiveStatus: 'expired',
      warningMessage: `Content review overdue (${diffDays} days since ${entry.lastVerifiedDate}). Verify latest rules, fees, and timelines on the official portal.`,
      badgeLabel: 'Review Overdue',
    };
  }

  if (diffDays >= Math.max(1, cycle - EXPIRY_WARNING_BUFFER_DAYS)) {
    const remaining = cycle - diffDays;
    return {
      daysSinceVerified: diffDays,
      isExpired: false,
      isExpiringSoon: true,
      effectiveStatus: 'needs_review',
      warningMessage: `Scheduled for re-verification in ${remaining} day${remaining === 1 ? '' : 's'}. Always confirm updates at the official office.`,
      badgeLabel: 'Review Soon',
    };
  }

  if (entry.sourceVerification.verificationStatus === 'needs_review') {
    return {
      daysSinceVerified: diffDays,
      isExpired: false,
      isExpiringSoon: false,
      effectiveStatus: 'needs_review',
      warningMessage:
        'Local fees or processing timelines vary by local body and require confirmation at the responsible office or official portal.',
      badgeLabel: 'Guidance — Confirm Locally',
    };
  }

  return {
    daysSinceVerified: diffDays,
    isExpired: false,
    isExpiringSoon: false,
    effectiveStatus: 'verified',
    warningMessage: null,
    badgeLabel: 'Source Referenced',
  };
}

export function validateKnowledgeEntry(entry: PanchayatKnowledgeEntry): string[] {
  const errors: string[] = [];
  const label = entry.id || entry.topicName || 'unknown-entry';

  if (!entry.id.trim()) errors.push(`[${label}] Missing id.`);
  if (!entry.topicName.trim()) errors.push(`[${label}] Missing topicName.`);
  if (!entry.simpleExplanation.trim()) errors.push(`[${label}] Missing simpleExplanation.`);
  if (!entry.eligibility.trim()) errors.push(`[${label}] Missing eligibility.`);
  if (!entry.responsibleOffice.trim()) errors.push(`[${label}] Missing responsibleOffice.`);

  if (!entry.requiredDocuments.length || entry.requiredDocuments.some((d) => !d.trim())) {
    errors.push(`[${label}] requiredDocuments must contain at least one non-empty item.`);
  }
  if (!entry.applicationProcedure.length || entry.applicationProcedure.some((s) => !s.trim())) {
    errors.push(`[${label}] applicationProcedure must contain at least one non-empty step.`);
  }
  if (!entry.commonMistakes.length || entry.commonMistakes.some((m) => !m.trim())) {
    errors.push(`[${label}] commonMistakes must contain at least one non-empty item.`);
  }

  if (!entry.officialFees.note.trim()) {
    errors.push(`[${label}] Missing officialFees.note.`);
  }
  if (!entry.expectedTimelines.note.trim()) {
    errors.push(`[${label}] Missing expectedTimelines.note.`);
  }

  if (!entry.officialReferenceLinks.length) {
    errors.push(`[${label}] Must include at least one official reference link.`);
  } else {
    for (const ref of entry.officialReferenceLinks) {
      if (!ref.label.trim()) {
        errors.push(`[${label}] Official reference link missing label.`);
      }
      if (!HTTPS_URL_PATTERN.test(ref.url)) {
        errors.push(`[${label}] Official reference URL must use https:// (${ref.url}).`);
      }
    }
  }

  if (!parseUtcDate(entry.lastVerifiedDate)) {
    errors.push(`[${label}] Invalid lastVerifiedDate format (${entry.lastVerifiedDate}).`);
  }
  if (entry.sourceVerification.lastVerifiedDate !== entry.lastVerifiedDate) {
    errors.push(`[${label}] sourceVerification.lastVerifiedDate must match lastVerifiedDate.`);
  }
  if (entry.sourceVerification.reviewCycleDays <= 0) {
    errors.push(`[${label}] reviewCycleDays must be positive.`);
  }
  if (!entry.sourceVerification.verifiedBy.trim()) {
    errors.push(`[${label}] Missing sourceVerification.verifiedBy.`);
  }
  if (!entry.sourceVerification.jurisdiction.trim()) {
    errors.push(`[${label}] Missing sourceVerification.jurisdiction.`);
  }

  return errors;
}

export function validateKnowledgeDatabase(
  entries: PanchayatKnowledgeEntry[],
): KnowledgeValidationResult {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const entry of entries) {
    if (seenIds.has(entry.id)) {
      errors.push(`Duplicate knowledge entry id: ${entry.id}`);
    }
    seenIds.add(entry.id);
    errors.push(...validateKnowledgeEntry(entry));
  }

  return {
    valid: errors.length === 0,
    errors,
    totalCount: entries.length,
  };
}

export function filterKnowledgeEntries(
  entries: PanchayatKnowledgeEntry[],
  query: string,
  category: KnowledgeCategory | 'all',
): PanchayatKnowledgeEntry[] {
  const normalized = query.trim().toLowerCase();

  return entries.filter((entry) => {
    const matchesCategory = category === 'all' || entry.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    return (
      entry.topicName.toLowerCase().includes(normalized) ||
      entry.simpleExplanation.toLowerCase().includes(normalized) ||
      entry.responsibleOffice.toLowerCase().includes(normalized) ||
      entry.requiredDocuments.some((doc) => doc.toLowerCase().includes(normalized)) ||
      entry.commonMistakes.some((mistake) => mistake.toLowerCase().includes(normalized))
    );
  });
}
