import { InformationSourceType } from '@/types';

export type AdminRole = 'citizen' | 'editor' | 'verifier' | 'admin';

export type AdminPermission =
  | 'guides:read'
  | 'guides:write'
  | 'schemes:read'
  | 'schemes:write'
  | 'announcements:write'
  | 'complaints:triage'
  | 'translations:write'
  | 'verification:approve'
  | 'feedback:triage'
  | 'analytics:read';

export type AdminSessionMode = 'local_preview' | 'backend_verified';

export interface AdminSession {
  mode: AdminSessionMode;
  role: AdminRole;
  displayName: string;
  apiBaseUrl?: string;
  authenticatedAt: string;
}

export type AdminTabId =
  | 'guides'
  | 'schemes'
  | 'announcements'
  | 'complaints'
  | 'translations'
  | 'verification'
  | 'feedback'
  | 'analytics';

export interface AdminGuideDraft {
  id: string;
  topicName: string;
  responsibleOffice: string;
  sourceUrl: string;
  status: 'draft' | 'pending_verification';
  note: string;
  updatedAt: string;
}

export interface AdminSchemeDraft {
  id: string;
  name: string;
  level: 'central' | 'tamil_nadu';
  department: string;
  officialUrl: string;
  status: 'draft' | 'pending_verification';
  updatedAt: string;
}

export interface AdminAnnouncementItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  sourceName: string;
  sourceUrl: string;
  sourceType: InformationSourceType;
  published: boolean;
  lastVerifiedDate: string;
  createdAt: string;
}

export type ComplaintTriageStatus = 'pending_review' | 'needs_info' | 'referred_to_portal';

export interface AdminComplaintTriage {
  draftId: string;
  status: ComplaintTriageStatus;
  internalNote: string;
  updatedByRole: AdminRole;
  updatedAt: string;
}

export interface AdminTranslationOverride {
  key: string;
  en: string;
  ta: string;
  hi: string;
  updatedAt: string;
}

export interface AdminVerificationRecord {
  guideId: string;
  localApproved: boolean;
  reviewerNote: string;
  reviewedByRole: AdminRole;
  reviewedAt: string;
}

export type FeedbackStatus = 'new' | 'reviewed' | 'resolved';

export interface AdminFeedbackItem {
  id: string;
  category: 'accuracy' | 'translation' | 'usability' | 'feature';
  message: string;
  status: FeedbackStatus;
  createdAt: string;
}

export interface AdminStoreState {
  guideDrafts: AdminGuideDraft[];
  schemeDrafts: AdminSchemeDraft[];
  announcements: AdminAnnouncementItem[];
  complaintTriages: Record<string, AdminComplaintTriage>;
  translations: AdminTranslationOverride[];
  verificationRecords: Record<string, AdminVerificationRecord>;
  feedbackItems: AdminFeedbackItem[];
}

export interface AdminAnalyticsSnapshot {
  totalGuides: number;
  draftGuides: number;
  staleOrExpiringGuides: number;
  locallyVerifiedGuides: number;
  totalSchemes: number;
  draftSchemes: number;
  totalAnnouncements: number;
  publishedAnnouncements: number;
  totalIssueDrafts: number;
  triagedIssues: number;
  issuesByCategory: Record<string, number>;
  translationKeyCount: number;
  translationCompletionPercent: number;
  totalFeedback: number;
  unresolvedFeedback: number;
}
