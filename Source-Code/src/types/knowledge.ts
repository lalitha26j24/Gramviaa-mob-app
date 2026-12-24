import { InformationSourceType } from '@/types';

export type KnowledgeCategory =
  | 'participation_rights'
  | 'certificates_taxes'
  | 'basic_services'
  | 'schemes_planning'
  | 'complaints';

export type VerificationStatus = 'verified' | 'needs_review' | 'expired';

export interface OfficialReferenceLink {
  label: string;
  url: string;
  sourceType: InformationSourceType;
  department?: string;
}

export interface VerifiableDetail {
  verified: boolean;
  note: string;
}

export interface SourceVerificationMetadata {
  sourceType: InformationSourceType;
  verificationStatus: VerificationStatus;
  verifiedBy: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  reviewCycleDays: number;
  jurisdiction: string;
  disclaimer?: string;
}

export interface PanchayatKnowledgeEntry {
  id: string;
  topicName: string;
  category: KnowledgeCategory;
  simpleExplanation: string;
  eligibility: string;
  requiredDocuments: string[];
  applicationProcedure: string[];
  responsibleOffice: string;
  officialFees: VerifiableDetail;
  expectedTimelines: VerifiableDetail;
  commonMistakes: string[];
  officialReferenceLinks: OfficialReferenceLink[];
  lastVerifiedDate: string; // YYYY-MM-DD
  sourceVerification: SourceVerificationMetadata;
}

export interface ContentFreshnessResult {
  daysSinceVerified: number;
  isExpired: boolean;
  isExpiringSoon: boolean;
  effectiveStatus: VerificationStatus;
  warningMessage: string | null;
  badgeLabel: string;
}

export interface KnowledgeValidationResult {
  valid: boolean;
  errors: string[];
  totalCount: number;
}
