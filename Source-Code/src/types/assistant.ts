export type ChatRole = 'user' | 'assistant';

export type AssistantIntent =
  | 'greeting'
  | 'service_explain'
  | 'scheme_recommend'
  | 'checklist'
  | 'privacy_safety'
  | 'complaint_help'
  | 'faq'
  | 'fallback';

export interface AssistantReference {
  label: string;
  url: string;
  lastVerifiedDate: string;
}

export interface AssistantSchemeCard {
  id: string;
  name: string;
  levelLabel: string;
  summary: string;
  officialUrl: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  intent?: AssistantIntent;
  title?: string;
  checklist?: string[];
  schemes?: AssistantSchemeCard[];
  references?: AssistantReference[];
  timestamp: string;
  sourceNote?: string;
}
