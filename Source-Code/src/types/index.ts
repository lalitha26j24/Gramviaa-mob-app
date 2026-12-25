export type SupportedLanguageCode = 'en' | 'ta' | 'hi';

export type InformationSourceType = 'official' | 'guidance';

export interface VerifiedSourceMeta {
  sourceName: string;
  sourceUrl?: string;
  lastVerifiedDate: string;
  sourceType: InformationSourceType;
}

export interface CorePillar {
  id: string;
  title: string;
  description: string;
}

export interface AsyncState<T> {
  status: 'idle' | 'loading' | 'success' | 'empty' | 'error';
  data?: T;
  errorMessage?: string;
}

export type MainTabKey = 'home' | 'services' | 'assistant' | 'report' | 'activity' | 'profile';

export type LocalBodyType =
  'Village Panchayat' | 'Town Panchayat' | 'Municipality' | 'Municipal Corporation';

export interface LocalBodyOption {
  id: string;
  name: string;
  type: LocalBodyType;
}

export interface DistrictOption {
  id: string;
  name: string;
  localBodies: LocalBodyOption[];
}

export interface StateOption {
  id: string;
  name: string;
  supported: boolean;
  note?: string;
  districts: DistrictOption[];
}

export interface SelectedLocation {
  stateId: string;
  stateName: string;
  districtId: string;
  districtName: string;
  localBodyId: string;
  localBodyName: string;
  localBodyType: LocalBodyType;
}

export type AccountMode = 'guest' | 'registered';

export interface UserProfile {
  fullName: string;
  contact?: string;
  preferredVillageNote?: string;
  registeredAt: string;
}

export interface FamilyAssistanceState {
  enabled: boolean;
  assistingLabel: string;
}

export type IssueCategory =
  | 'roads'
  | 'drinking_water'
  | 'drainage'
  | 'streetlights'
  | 'garbage'
  | 'infrastructure'
  | 'sanitation'
  | 'other';

export interface IssueCoordinates {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
}

export interface IssueDraft {
  id: string;
  referenceId?: string;
  category: IssueCategory;
  title: string;
  description: string;
  locationLabel: string;
  landmark?: string;
  coordinates?: IssueCoordinates;
  photoUris?: string[];
  createdAt: string;
  status: 'draft_local';
}

export interface ServiceGuidePreview {
  id: string;
  title: string;
  category: string;
  summary: string;
  documents: string[];
  office: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string;
}
