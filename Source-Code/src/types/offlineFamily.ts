import { TextScaleOption } from '@/theme';
import { SupportedLanguageCode } from '@/types';

export type FamilyRelationship =
  'self' | 'mother' | 'father' | 'spouse' | 'elder' | 'child' | 'neighbor';

export interface FamilyMemberProfile {
  id: string;
  name: string;
  relationship: FamilyRelationship;
  preferredLanguage: SupportedLanguageCode;
  preferredTextScale: TextScaleOption;
  savedGuideIds: string[];
  savedSchemeIds: string[];
  createdAt: string; // YYYY-MM-DD
}

export type SyncEntityType =
  'guide' | 'scheme' | 'checklist' | 'complaint_draft' | 'family_profile';

export type SyncStatus = 'pending_local' | 'failed_offline' | 'synced';

export interface SyncQueueItem {
  id: string;
  entityType: SyncEntityType;
  label: string;
  action: 'save' | 'update' | 'delete';
  status: SyncStatus;
  createdAt: string; // YYYY-MM-DD
}

export interface SyncMetadata {
  lastAttemptAt: string | null;
  lastSyncedAt: string | null;
  mode: 'offline_local_only' | 'backend_connected';
  statusMessage: string;
}

export interface OfflineFamilyPersistedState {
  activeMemberId: string;
  members: FamilyMemberProfile[];
  syncQueue: SyncQueueItem[];
  syncMeta: SyncMetadata;
}
