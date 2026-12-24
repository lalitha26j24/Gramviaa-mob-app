export type SupportedLanguageCode = 'en' | 'ta';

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
