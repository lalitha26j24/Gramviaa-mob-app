import { IconName } from '@/components/AppButton';
import { InformationSourceType } from '@/types';

export type ServiceCategory =
  | 'certificates'
  | 'revenue'
  | 'agriculture'
  | 'education'
  | 'employment'
  | 'housing'
  | 'health_welfare'
  | 'local_panchayat'
  | 'utilities'
  | 'permissions_registration';

export type ApplicationMethodType =
  'Online Portal' | 'TN e-Sevai Centre' | 'In-Person Office' | 'Hybrid (Online / Office)';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface FeesAndTimelinesInfo {
  feesVerified: boolean;
  feesNote: string;
  timelinesVerified: boolean;
  timelinesNote: string;
}

export interface GovernmentServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  overview: string;
  eligibility: string;
  documents: string[];
  stepByStepProcedure: string[];
  responsibleAuthority: string;
  applicationMethod: ApplicationMethodType;
  officialApplicationLabel: string;
  officialApplicationUrl: string;
  feesAndTimelines: FeesAndTimelinesInfo;
  faqs: ServiceFaqItem[];
  sourceType: InformationSourceType;
  lastVerifiedDate: string; // YYYY-MM-DD
  jurisdiction: string;
}

export interface JourneyQuestionOption {
  id: string;
  label: string;
  extraDocuments?: string[];
  additionalNote?: string;
}

export interface JourneyQuestion {
  id: string;
  prompt: string;
  options: JourneyQuestionOption[];
}

export interface SmartServiceJourney {
  id: string;
  problemStatement: string;
  shortLabel: string;
  icon: IconName;
  processExplanation: string;
  likelyServiceIds: string[];
  questions: JourneyQuestion[];
  baseChecklist: string[];
  safetyNote?: string;
}

export interface ServicesCatalogValidation {
  valid: boolean;
  errors: string[];
  totalCount: number;
  categoriesCovered: ServiceCategory[];
}
