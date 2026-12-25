export type DevelopmentSector =
  'gpdp' | 'roads_infra' | 'water_sanitation' | 'rural_employment' | 'housing_amenities';

export interface PublicDevelopmentSource {
  id: string;
  title: string;
  sector: DevelopmentSector;
  department: string;
  summary: string;
  whatYouCanCheck: string[];
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  statusNote: string;
}

export interface GramSabhaNoteItem {
  id: string;
  kind: 'question' | 'suggestion';
  topic: string;
  wardOrStreet: string;
  text: string;
  createdAt: string; // YYYY-MM-DD
}

export interface DevelopmentCatalogValidation {
  valid: boolean;
  errors: string[];
  totalCount: number;
  sectorsCovered: DevelopmentSector[];
}
