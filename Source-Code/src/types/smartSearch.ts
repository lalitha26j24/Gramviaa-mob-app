import { DashboardRoute } from '@/types/dashboard';

export type SmartSearchEntityType = 'service' | 'scheme' | 'document' | 'office' | 'guide' | 'faq';

export type SearchMatchReason = 'exact' | 'synonym' | 'typo' | 'tamil';

export interface SmartSearchIndexEntry {
  id: string;
  title: string;
  subtitle: string;
  entityType: SmartSearchEntityType;
  keywords: string[];
  route: DashboardRoute;
  guideId?: string;
}

export interface SmartSearchResult {
  id: string;
  title: string;
  subtitle: string;
  entityType: SmartSearchEntityType;
  typeLabel: string;
  route: DashboardRoute;
  guideId?: string;
  score: number;
  matchedVia: SearchMatchReason;
}

export interface SearchSuggestion {
  id: string;
  label: string;
  query: string;
  language: 'en' | 'ta' | 'hi';
}

export interface SmartSearchOptions {
  filterType?: SmartSearchEntityType | 'all';
  limit?: number;
}
