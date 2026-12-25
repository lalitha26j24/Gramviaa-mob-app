import { AdminRole } from '../config/adminRoles';

export interface UserDocument {
  email: string;
  passwordHash: string;
  displayName: string;
  role: AdminRole;
  preferredLanguage: 'en' | 'ta' | 'hi';
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GuideDocument {
  slug: string;
  topicName: string;
  category: string;
  responsibleOffice: string;
  officialSourceUrl: string;
  lastVerifiedDate: string;
  verificationStatus: 'verified' | 'needs_review' | 'expired';
  reviewCycleDays: number;
  updatedAt: string;
}

export interface SchemeDocument {
  slug: string;
  name: string;
  level: 'central' | 'tamil_nadu';
  department: string;
  officialApplicationUrl: string;
  lastVerifiedDate: string;
  updatedAt: string;
}

export interface AnnouncementDocument {
  title: string;
  summary: string;
  category: string;
  sourceName: string;
  sourceUrl: string;
  published: boolean;
  lastVerifiedDate: string;
  createdAt: string;
}

export interface FeedbackDocument {
  category: 'accuracy' | 'translation' | 'usability' | 'feature';
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
}

export interface AuditLogDocument {
  actorUserId: string;
  actorRole: AdminRole;
  action: string;
  resourceType: string;
  resourceId: string;
  createdAt: string;
}

/**
 * Declarative schema field constraints shared by Mongoose runtime models (server/index.mjs)
 * and TypeScript validation tests. Aadhaar, OTP, and banking columns are intentionally excluded.
 */
export const SCHEMA_POLICIES = {
  forbiddenFields: ['aadhaar', 'aadharNumber', 'otp', 'bankAccount', 'ifsc', 'cvv'] as const,
  httpsRequiredFields: [
    'guides.officialSourceUrl',
    'schemes.officialApplicationUrl',
    'announcements.sourceUrl',
  ] as const,
  indexedFields: [
    'users.email (unique)',
    'guides.slug (unique)',
    'schemes.slug (unique)',
    'announcements.published',
    'auditLogs.createdAt',
  ] as const,
};
