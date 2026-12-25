import { IconName } from '@/components/AppButton';
import { InformationSourceType } from '@/types';

export type DashboardRoute =
  | '/services'
  | '/assistant'
  | '/report'
  | '/activity'
  | '/profile'
  | '/readiness'
  | '/prepare'
  | '/schemes'
  | '/voice-assist'
  | '/scanner'
  | '/offices'
  | '/development'
  | '/academy'
  | '/offline-family'
  | '/accessibility'
  | '/admin'
  | '/integrations';

export interface RecentGuideVisit {
  guideId: string;
  title: string;
  visitedAt: string;
}

export interface LastVisitedAction {
  label: string;
  subtitle: string;
  route: DashboardRoute;
  guideId?: string;
  updatedAt: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  note: string;
  checked: boolean;
}

export interface WelfareSchemePreview {
  id: string;
  title: string;
  department: string;
  summary: string;
  eligibilityNote: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  sourceType: InformationSourceType;
  lastVerifiedDate: string;
}

export interface GovernmentOfficeRef {
  id: string;
  name: string;
  handles: string;
  jurisdictionLevel: string;
  icon: IconName;
  hoursNote: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string;
}

export interface VerifiedAnnouncement {
  id: string;
  title: string;
  summary: string;
  category: string;
  sourceName: string;
  sourceUrl: string;
  sourceType: InformationSourceType;
  lastVerifiedDate: string;
}

export interface DevelopmentHighlight {
  id: string;
  title: string;
  focusArea: string;
  summary: string;
  portalLabel: string;
  portalUrl: string;
  lastVerifiedDate: string;
}

export interface CitizenAwarenessTip {
  id: string;
  title: string;
  message: string;
  icon: IconName;
}

export type SearchResultType = 'guide' | 'scheme' | 'office' | 'announcement' | 'faq';

export interface UniversalSearchResult {
  id: string;
  title: string;
  subtitle: string;
  type: SearchResultType;
  typeLabel: string;
  route: DashboardRoute;
  queryHint?: string;
}
