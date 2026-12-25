import AsyncStorage from '@react-native-async-storage/async-storage';

import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import { IssueDraft } from '@/types';
import {
  AdminAnalyticsSnapshot,
  AdminPermission,
  AdminRole,
  AdminSession,
  AdminStoreState,
  AdminTranslationOverride,
} from '@/types/admin';
import { getContentFreshness } from '@/utils/knowledgeValidation';
import { fetchWithTimeout } from '@/utils/networkPolicy';

const ADMIN_STORAGE_KEY = 'gramvia_admin_workspace_v1';
const HTTPS_URL_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const AADHAAR_PATTERN = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const SENSITIVE_KEYWORDS = /\b(aadhaar|aadhar|otp|cvv|pin number|bank account|ifsc|password)\b/i;

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  citizen: 'Citizen (No Admin Access)',
  editor: 'Content Editor',
  verifier: 'Content Verifier',
  admin: 'Administrator',
};

export const ADMIN_ROLE_PERMISSIONS: Record<AdminRole, readonly AdminPermission[]> = {
  citizen: [],
  editor: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'translations:write',
    'analytics:read',
  ],
  verifier: ['guides:read', 'schemes:read', 'verification:approve', 'analytics:read'],
  admin: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'complaints:triage',
    'translations:write',
    'verification:approve',
    'feedback:triage',
    'analytics:read',
  ],
};

export function hasAdminPermission(role: AdminRole, permission: AdminPermission): boolean {
  return ADMIN_ROLE_PERMISSIONS[role].includes(permission);
}

export function isValidHttpsUrl(url: string): boolean {
  return HTTPS_URL_PATTERN.test(url.trim());
}

export function containsSensitiveCitizenData(text: string): boolean {
  return AADHAAR_PATTERN.test(text) || SENSITIVE_KEYWORDS.test(text);
}

export const DEFAULT_TRANSLATION_ENTRIES: AdminTranslationOverride[] = [
  {
    key: 'home.welcome',
    en: 'Your Village. Your Rights. Your Digital Guide.',
    ta: 'உங்கள் கிராமம். உங்கள் உரிமைகள். உங்கள் டிஜிட்டல் வழிகாட்டி.',
    hi: 'आपका गाँव। आपके अधिकार। आपका डिजिटल मार्गदर्शक।',
    updatedAt: '2026-12-25',
  },
  {
    key: 'common.officialPortalNote',
    en: 'Citizen guidance platform, not a replacement for official portals.',
    ta: 'இது குடிமக்கள் வழிகாட்டி தளம் மட்டுமே; அதிகாரப்பூர்வ இணையதளத்திற்கு மாற்று அல்ல.',
    hi: 'यह नागरिक मार्गदर्शन मंच है, आधिकारिक सरकारी पोर्टल का विकल्प नहीं।',
    updatedAt: '2026-12-25',
  },
  {
    key: 'report.localDraftNotice',
    en: 'Saved locally on this device — submit officially through government portals.',
    ta: 'இந்த சாதனத்தில் மட்டுமே சேமிக்கப்பட்டது — அதிகாரப்பூர்வ இணையதளத்தில் சமர்ப்பிக்கவும்.',
    hi: 'इस डिवाइस पर स्थानीय रूप से सहेजा गया — आधिकारिक पोर्टल पर जमा करें।',
    updatedAt: '2026-12-25',
  },
];

export const INITIAL_ADMIN_STORE: AdminStoreState = {
  guideDrafts: [],
  schemeDrafts: [],
  announcements: [
    {
      id: 'ann-default-1',
      title: 'Verify Official Fees & Timelines Before Applying',
      summary:
        'Always cross-check fees, deadlines, and supporting proofs on official Tamil Nadu portals before paying any third-party charges.',
      category: 'Citizen Notice',
      sourceName: 'TN e-Sevai Portal',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      sourceType: 'official',
      published: true,
      lastVerifiedDate: '2026-12-24',
      createdAt: '2026-12-24T00:00:00.000Z',
    },
  ],
  complaintTriages: {},
  translations: DEFAULT_TRANSLATION_ENTRIES,
  verificationRecords: {},
  feedbackItems: [],
};

export function createLocalTimestamp(): string {
  return new Date().toISOString();
}

export function createTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createAdminId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export async function loadAdminStore(): Promise<AdminStoreState> {
  try {
    const raw = await AsyncStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) {
      return INITIAL_ADMIN_STORE;
    }
    const parsed = JSON.parse(raw) as Partial<AdminStoreState>;
    return {
      guideDrafts: Array.isArray(parsed.guideDrafts) ? parsed.guideDrafts : [],
      schemeDrafts: Array.isArray(parsed.schemeDrafts) ? parsed.schemeDrafts : [],
      announcements: Array.isArray(parsed.announcements)
        ? parsed.announcements
        : INITIAL_ADMIN_STORE.announcements,
      complaintTriages:
        parsed.complaintTriages && typeof parsed.complaintTriages === 'object'
          ? parsed.complaintTriages
          : {},
      translations:
        Array.isArray(parsed.translations) && parsed.translations.length > 0
          ? parsed.translations
          : DEFAULT_TRANSLATION_ENTRIES,
      verificationRecords:
        parsed.verificationRecords && typeof parsed.verificationRecords === 'object'
          ? parsed.verificationRecords
          : {},
      feedbackItems: Array.isArray(parsed.feedbackItems) ? parsed.feedbackItems : [],
    };
  } catch {
    return INITIAL_ADMIN_STORE;
  }
}

export async function saveAdminStore(store: AdminStoreState): Promise<void> {
  try {
    await AsyncStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage write errors safely.
  }
}

export interface BackendLoginResult {
  ok: boolean;
  session?: AdminSession;
  error?: string;
}

/**
 * Attempts real HTTPS authentication against a configured Gramvia Express admin endpoint.
 * Never fabricates login success, never stores passwords, and rejects non-HTTPS URLs.
 */
export async function loginToAdminBackend(params: {
  apiBaseUrl: string;
  email: string;
  passcode: string;
  fetchFn?: typeof fetch;
}): Promise<BackendLoginResult> {
  const baseUrl = params.apiBaseUrl.trim().replace(/\/+$/, '');
  if (!isValidHttpsUrl(baseUrl)) {
    return { ok: false, error: 'Admin backend URL must start with https://.' };
  }
  if (!params.email.trim() || !params.passcode.trim()) {
    return { ok: false, error: 'Enter both admin email and passcode.' };
  }

  try {
    const response = await fetchWithTimeout(
      `${baseUrl}/api/v1/admin/login`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: params.email.trim(),
          passcode: params.passcode,
        }),
      },
      8000,
      params.fetchFn,
    );

    if (!response.ok) {
      return {
        ok: false,
        error: `Authentication failed (HTTP ${response.status}). Confirm credentials and server availability.`,
      };
    }

    const payload = (await response.json()) as {
      token?: string;
      role?: AdminRole;
      displayName?: string;
    };

    if (!payload.token || !payload.role || payload.role === 'citizen') {
      return {
        ok: false,
        error: 'Server response did not grant an authorized admin role.',
      };
    }

    return {
      ok: true,
      session: {
        mode: 'backend_verified',
        role: payload.role,
        displayName: payload.displayName || params.email.trim(),
        apiBaseUrl: baseUrl,
        authenticatedAt: createLocalTimestamp(),
      },
    };
  } catch {
    return {
      ok: false,
      error:
        'Could not reach the configured admin server. Use Local Review Workspace for offline review.',
    };
  }
}

export function createLocalPreviewSession(role: AdminRole): AdminSession | null {
  if (role === 'citizen') {
    return null;
  }
  return {
    mode: 'local_preview',
    role,
    displayName: ADMIN_ROLE_LABELS[role],
    authenticatedAt: createLocalTimestamp(),
  };
}

export function computeAdminAnalytics(
  store: AdminStoreState,
  issueDrafts: IssueDraft[],
  referenceDate: Date = new Date(),
): AdminAnalyticsSnapshot {
  const staleOrExpiringGuides = PANCHAYAT_KNOWLEDGE_BASE.filter((guide) => {
    const freshness = getContentFreshness(guide, referenceDate);
    return freshness.isExpired || freshness.isExpiringSoon;
  }).length;

  const locallyVerifiedGuides = Object.values(store.verificationRecords).filter(
    (record) => record.localApproved,
  ).length;

  const publishedAnnouncements = store.announcements.filter((item) => item.published).length;

  const issuesByCategory: Record<string, number> = {};
  for (const draft of issueDrafts) {
    issuesByCategory[draft.category] = (issuesByCategory[draft.category] || 0) + 1;
  }

  const totalCells = store.translations.length * 3;
  let filledCells = 0;
  for (const row of store.translations) {
    if (row.en.trim()) filledCells += 1;
    if (row.ta.trim()) filledCells += 1;
    if (row.hi.trim()) filledCells += 1;
  }
  const translationCompletionPercent =
    totalCells > 0 ? Math.round((filledCells / totalCells) * 100) : 0;

  const unresolvedFeedback = store.feedbackItems.filter(
    (item) => item.status !== 'resolved',
  ).length;

  return {
    totalGuides: PANCHAYAT_KNOWLEDGE_BASE.length,
    draftGuides: store.guideDrafts.length,
    staleOrExpiringGuides,
    locallyVerifiedGuides,
    totalSchemes: GOVERNMENT_SCHEMES.length,
    draftSchemes: store.schemeDrafts.length,
    totalAnnouncements: store.announcements.length,
    publishedAnnouncements,
    totalIssueDrafts: issueDrafts.length,
    triagedIssues: Object.keys(store.complaintTriages).length,
    issuesByCategory,
    translationKeyCount: store.translations.length,
    translationCompletionPercent,
    totalFeedback: store.feedbackItems.length,
    unresolvedFeedback,
  };
}
