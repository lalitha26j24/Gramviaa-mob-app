import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  FamilyMemberProfile,
  FamilyRelationship,
  OfflineFamilyPersistedState,
  SyncEntityType,
  SyncMetadata,
  SyncQueueItem,
} from '@/types/offlineFamily';

export const OFFLINE_FAMILY_STORAGE_KEY = 'gramvia_offline_family_v1';

export const RELATIONSHIP_LABELS: Record<FamilyRelationship, string> = {
  self: 'Self',
  mother: 'Mother',
  father: 'Father',
  spouse: 'Spouse',
  elder: 'Elder / Grandparent',
  child: 'Student / Child',
  neighbor: 'Neighbor',
};

export const DEFAULT_PRIMARY_MEMBER: FamilyMemberProfile = {
  id: 'member-primary',
  name: 'Primary Citizen',
  relationship: 'self',
  preferredLanguage: 'en',
  preferredTextScale: 'medium',
  savedGuideIds: ['guide-house-ownership', 'guide-gram-sabha'],
  savedSchemeIds: ['sch-tn-cmchis', 'sch-mgnrega'],
  createdAt: '2026-12-25',
};

export const DEFAULT_SYNC_META: SyncMetadata = {
  lastAttemptAt: null,
  lastSyncedAt: null,
  mode: 'offline_local_only',
  statusMessage:
    'All saved guides, schemes, checklists, and draft complaints are stored safely offline on this device. No cloud backend is connected yet.',
};

export function createDefaultOfflineFamilyState(): OfflineFamilyPersistedState {
  return {
    activeMemberId: DEFAULT_PRIMARY_MEMBER.id,
    members: [DEFAULT_PRIMARY_MEMBER],
    syncQueue: [],
    syncMeta: DEFAULT_SYNC_META,
  };
}

export function createSyncQueueItem(
  entityType: SyncEntityType,
  label: string,
  action: SyncQueueItem['action'] = 'save',
): SyncQueueItem {
  return {
    id: `sync-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    entityType,
    label,
    action,
    status: 'pending_local',
    createdAt: new Date().toISOString().slice(0, 10),
  };
}

export async function loadOfflineFamilyState(): Promise<OfflineFamilyPersistedState> {
  try {
    const raw = await AsyncStorage.getItem(OFFLINE_FAMILY_STORAGE_KEY);
    if (!raw) {
      return createDefaultOfflineFamilyState();
    }
    const parsed = JSON.parse(raw) as Partial<OfflineFamilyPersistedState>;
    const members =
      Array.isArray(parsed.members) && parsed.members.length > 0
        ? parsed.members
        : [DEFAULT_PRIMARY_MEMBER];
    const activeMemberId = members.some((m) => m.id === parsed.activeMemberId)
      ? (parsed.activeMemberId as string)
      : members[0].id;

    return {
      activeMemberId,
      members,
      syncQueue: Array.isArray(parsed.syncQueue) ? parsed.syncQueue : [],
      syncMeta: parsed.syncMeta ?? DEFAULT_SYNC_META,
    };
  } catch {
    return createDefaultOfflineFamilyState();
  }
}

export async function saveOfflineFamilyState(state: OfflineFamilyPersistedState): Promise<void> {
  try {
    await AsyncStorage.setItem(OFFLINE_FAMILY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors safely.
  }
}

export interface SyncAttemptResult {
  updatedQueue: SyncQueueItem[];
  meta: SyncMetadata;
}

/**
 * Honest synchronization check:
 * Only marks items 'synced' if a configured backend endpoint responds with HTTP 2xx.
 * Otherwise keeps items queued locally and explains offline status honestly.
 */
export async function attemptSyncWithBackend(
  queue: SyncQueueItem[],
  options?: { apiBaseUrl?: string; fetchFn?: typeof fetch },
): Promise<SyncAttemptResult> {
  const nowLabel = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const endpoint = (options?.apiBaseUrl ?? '').trim();
  const fetcher = options?.fetchFn ?? (typeof fetch === 'function' ? fetch : undefined);

  if (queue.length === 0) {
    return {
      updatedQueue: [],
      meta: {
        lastAttemptAt: nowLabel,
        lastSyncedAt: null,
        mode: 'offline_local_only',
        statusMessage: 'Everything saved locally is up to date — no pending sync items.',
      },
    };
  }

  if (!endpoint || !fetcher) {
    return {
      updatedQueue: queue.map((item) =>
        item.status === 'synced' ? item : { ...item, status: 'pending_local' },
      ),
      meta: {
        lastAttemptAt: nowLabel,
        lastSyncedAt: null,
        mode: 'offline_local_only',
        statusMessage: `${queue.length} change${queue.length === 1 ? '' : 's'} queued safely on this device. Cloud sync will activate once the Gramvia backend server is connected.`,
      },
    };
  }

  try {
    const response = await fetcher(`${endpoint.replace(/\/$/, '')}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: queue.filter((i) => i.status !== 'synced') }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return {
      updatedQueue: queue.map((item) => ({ ...item, status: 'synced' })),
      meta: {
        lastAttemptAt: nowLabel,
        lastSyncedAt: nowLabel,
        mode: 'backend_connected',
        statusMessage: `Successfully synchronized ${queue.length} item${queue.length === 1 ? '' : 's'} with the backend server.`,
      },
    };
  } catch {
    return {
      updatedQueue: queue.map((item) =>
        item.status === 'synced' ? item : { ...item, status: 'failed_offline' },
      ),
      meta: {
        lastAttemptAt: nowLabel,
        lastSyncedAt: null,
        mode: 'offline_local_only',
        statusMessage:
          'Backend server is unreachable right now. Your items remain saved offline and queued to retry later.',
      },
    };
  }
}
