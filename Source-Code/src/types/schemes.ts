export type SchemeGovernmentLevel = 'central' | 'tamil_nadu';

export type SchemeCategory =
  | 'agriculture'
  | 'employment'
  | 'education'
  | 'housing'
  | 'health'
  | 'women_family'
  | 'social_security';

export type CitizenProfileTag =
  'rural' | 'farmer' | 'student' | 'woman' | 'senior' | 'worker' | 'family' | 'disability';

export interface GovernmentScheme {
  id: string;
  name: string;
  level: SchemeGovernmentLevel;
  category: SchemeCategory;
  department: string;
  summary: string;
  benefits: string[];
  benefitsNote: string;
  eligibilityCriteria: string[];
  eligibilityTags: CitizenProfileTag[];
  requiredDocuments: string[];
  applicationChannel: string;
  officialApplicationLabel: string;
  officialApplicationUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
}

export interface SchemeMatchResult {
  scheme: GovernmentScheme;
  matchedTags: CitizenProfileTag[];
  matchCount: number;
  suggestionReason: string;
}

export interface SchemeCatalogValidation {
  valid: boolean;
  errors: string[];
  totalCount: number;
  centralCount: number;
  tamilNaduCount: number;
}
