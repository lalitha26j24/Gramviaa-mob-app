import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { DEFAULT_CHECKLIST_ITEMS } from '@/data/dashboardData';
import { DEFAULT_LOCATION } from '@/data/locations';
import { getTranslations, TranslationBundle } from '@/i18n/translations';
import { TextScaleOption, ThemeMode, useTheme } from '@/theme';
import {
  AccountMode,
  FamilyAssistanceState,
  IssueDraft,
  SelectedLocation,
  SupportedLanguageCode,
  UserProfile,
} from '@/types';
import { ChecklistItem, LastVisitedAction, RecentGuideVisit } from '@/types/dashboard';
import { generateLocalDraftReferenceId } from '@/utils/issueReporting';

const STORAGE_KEY = 'gramvia_app_state_v1';
const MAX_RECENT_GUIDES = 5;

interface PersistedSnapshot {
  onboardingCompleted: boolean;
  language: SupportedLanguageCode;
  location: SelectedLocation;
  accountMode: AccountMode;
  profile: UserProfile | null;
  familyAssistance: FamilyAssistanceState;
  issueDrafts: IssueDraft[];
  recentGuides?: RecentGuideVisit[];
  checklistItems?: ChecklistItem[];
  lastActivity?: LastVisitedAction | null;
  themeMode?: ThemeMode;
  textScaleOption?: TextScaleOption;
}

const DEFAULT_FAMILY_ASSISTANCE: FamilyAssistanceState = {
  enabled: false,
  assistingLabel: '',
};

interface AppContextValue {
  hydrated: boolean;
  onboardingCompleted: boolean;
  language: SupportedLanguageCode;
  t: TranslationBundle;
  location: SelectedLocation;
  accountMode: AccountMode;
  profile: UserProfile | null;
  familyAssistance: FamilyAssistanceState;
  issueDrafts: IssueDraft[];
  recentGuides: RecentGuideVisit[];
  checklistItems: ChecklistItem[];
  lastActivity: LastVisitedAction | null;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  setLanguage: (lang: SupportedLanguageCode) => void;
  setLocation: (location: SelectedLocation) => void;
  continueAsGuest: () => void;
  registerLocalProfile: (input: {
    fullName: string;
    contact?: string;
    preferredVillageNote?: string;
  }) => void;
  clearLocalProfile: () => void;
  setFamilyAssistance: (next: FamilyAssistanceState) => void;
  addIssueDraft: (
    draft: Omit<IssueDraft, 'id' | 'createdAt' | 'status' | 'referenceId'>,
  ) => IssueDraft;
  deleteIssueDraft: (id: string) => void;
  recordGuideVisit: (guideId: string, title: string) => void;
  toggleChecklistItem: (id: string) => void;
  resetChecklist: () => void;
  recordLastActivity: (action: Omit<LastVisitedAction, 'updatedAt'>) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface AppProviderProps {
  children: React.ReactNode;
  initialOnboardingCompleted?: boolean;
  skipHydration?: boolean;
}

export function AppProvider({
  children,
  initialOnboardingCompleted = false,
  skipHydration = false,
}: AppProviderProps) {
  const {
    mode: themeMode,
    setMode: setThemeMode,
    textScaleOption,
    setTextScaleOption,
  } = useTheme();

  const [hydrated, setHydrated] = useState(skipHydration);
  const [onboardingCompleted, setOnboardingCompleted] = useState(initialOnboardingCompleted);
  const [language, setLanguageState] = useState<SupportedLanguageCode>('en');
  const [location, setLocationState] = useState<SelectedLocation>(DEFAULT_LOCATION);
  const [accountMode, setAccountMode] = useState<AccountMode>('guest');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [familyAssistance, setFamilyAssistanceState] =
    useState<FamilyAssistanceState>(DEFAULT_FAMILY_ASSISTANCE);
  const [issueDrafts, setIssueDrafts] = useState<IssueDraft[]>([]);
  const [recentGuides, setRecentGuides] = useState<RecentGuideVisit[]>([]);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST_ITEMS);
  const [lastActivity, setLastActivity] = useState<LastVisitedAction | null>(null);

  useEffect(() => {
    if (skipHydration) {
      return;
    }

    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) {
          return;
        }
        const parsed = JSON.parse(raw) as Partial<PersistedSnapshot>;
        if (typeof parsed.onboardingCompleted === 'boolean') {
          setOnboardingCompleted(parsed.onboardingCompleted);
        }
        if (parsed.language === 'en' || parsed.language === 'ta' || parsed.language === 'hi') {
          setLanguageState(parsed.language);
        }
        if (
          parsed.location?.stateId &&
          parsed.location?.districtId &&
          parsed.location?.localBodyId
        ) {
          setLocationState(parsed.location);
        }
        if (parsed.accountMode === 'guest' || parsed.accountMode === 'registered') {
          setAccountMode(parsed.accountMode);
        }
        if (parsed.profile) {
          setProfile(parsed.profile);
        }
        if (parsed.familyAssistance) {
          setFamilyAssistanceState(parsed.familyAssistance);
        }
        if (Array.isArray(parsed.issueDrafts)) {
          setIssueDrafts(parsed.issueDrafts);
        }
        if (Array.isArray(parsed.recentGuides)) {
          setRecentGuides(parsed.recentGuides.slice(0, MAX_RECENT_GUIDES));
        }
        if (Array.isArray(parsed.checklistItems) && parsed.checklistItems.length > 0) {
          setChecklistItems(parsed.checklistItems);
        }
        if (parsed.lastActivity && parsed.lastActivity.route && parsed.lastActivity.label) {
          setLastActivity(parsed.lastActivity);
        }
        if (
          parsed.themeMode === 'light' ||
          parsed.themeMode === 'dark' ||
          parsed.themeMode === 'highContrast'
        ) {
          setThemeMode(parsed.themeMode);
        }
        if (
          parsed.textScaleOption === 'small' ||
          parsed.textScaleOption === 'medium' ||
          parsed.textScaleOption === 'large' ||
          parsed.textScaleOption === 'extraLarge'
        ) {
          setTextScaleOption(parsed.textScaleOption);
        }
      })
      .catch(() => {
        // Ignore storage read errors and proceed with safe defaults.
      })
      .finally(() => {
        if (active) {
          setHydrated(true);
        }
      });

    return () => {
      active = false;
    };
  }, [skipHydration, setThemeMode, setTextScaleOption]);

  useEffect(() => {
    if (!hydrated || skipHydration) {
      return;
    }

    const snapshot: PersistedSnapshot = {
      onboardingCompleted,
      language,
      location,
      accountMode,
      profile,
      familyAssistance,
      issueDrafts,
      recentGuides,
      checklistItems,
      lastActivity,
      themeMode,
      textScaleOption,
    };

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot)).catch(() => {
      // Ignore write failures in restricted environments.
    });
  }, [
    hydrated,
    skipHydration,
    onboardingCompleted,
    language,
    location,
    accountMode,
    profile,
    familyAssistance,
    issueDrafts,
    recentGuides,
    checklistItems,
    lastActivity,
    themeMode,
    textScaleOption,
  ]);

  const completeOnboarding = useCallback(() => setOnboardingCompleted(true), []);
  const resetOnboarding = useCallback(() => setOnboardingCompleted(false), []);
  const setLanguage = useCallback((lang: SupportedLanguageCode) => setLanguageState(lang), []);
  const setLocation = useCallback((next: SelectedLocation) => setLocationState(next), []);
  const continueAsGuest = useCallback(() => {
    setAccountMode('guest');
  }, []);

  const registerLocalProfile = useCallback(
    (input: { fullName: string; contact?: string; preferredVillageNote?: string }) => {
      setProfile({
        fullName: input.fullName.trim(),
        contact: input.contact?.trim() || undefined,
        preferredVillageNote: input.preferredVillageNote?.trim() || undefined,
        registeredAt: new Date().toISOString().slice(0, 10),
      });
      setAccountMode('registered');
    },
    [],
  );

  const clearLocalProfile = useCallback(() => {
    setProfile(null);
    setAccountMode('guest');
  }, []);

  const setFamilyAssistance = useCallback(
    (next: FamilyAssistanceState) => {
      setFamilyAssistanceState(next);
      if (next.enabled && (textScaleOption === 'small' || textScaleOption === 'medium')) {
        setTextScaleOption('large');
      }
    },
    [textScaleOption, setTextScaleOption],
  );

  const addIssueDraft = useCallback(
    (draft: Omit<IssueDraft, 'id' | 'createdAt' | 'status' | 'referenceId'>): IssueDraft => {
      const now = new Date();
      const today = now.toISOString().slice(0, 10);
      const referenceId = generateLocalDraftReferenceId(draft.category, now);
      const next: IssueDraft = {
        ...draft,
        id: `draft-${Date.now()}`,
        referenceId,
        createdAt: today,
        status: 'draft_local',
      };
      setIssueDrafts((prev) => [next, ...prev]);
      setLastActivity({
        label: draft.title,
        subtitle: `Local draft ${referenceId} saved in My Activity`,
        route: '/activity',
        updatedAt: today,
      });
      return next;
    },
    [],
  );

  const deleteIssueDraft = useCallback((id: string) => {
    setIssueDrafts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const recordGuideVisit = useCallback((guideId: string, title: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setRecentGuides((prev) => {
      const deduped = prev.filter((item) => item.guideId !== guideId);
      return [{ guideId, title, visitedAt: today }, ...deduped].slice(0, MAX_RECENT_GUIDES);
    });
    setLastActivity({
      label: title,
      subtitle: 'Last viewed Panchayat guide',
      route: '/services',
      guideId,
      updatedAt: today,
    });
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setChecklistItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
    );
  }, []);

  const resetChecklist = useCallback(() => {
    setChecklistItems(DEFAULT_CHECKLIST_ITEMS.map((item) => ({ ...item, checked: false })));
  }, []);

  const recordLastActivity = useCallback((action: Omit<LastVisitedAction, 'updatedAt'>) => {
    setLastActivity({
      ...action,
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      hydrated,
      onboardingCompleted,
      language,
      t: getTranslations(language),
      location,
      accountMode,
      profile,
      familyAssistance,
      issueDrafts,
      recentGuides,
      checklistItems,
      lastActivity,
      completeOnboarding,
      resetOnboarding,
      setLanguage,
      setLocation,
      continueAsGuest,
      registerLocalProfile,
      clearLocalProfile,
      setFamilyAssistance,
      addIssueDraft,
      deleteIssueDraft,
      recordGuideVisit,
      toggleChecklistItem,
      resetChecklist,
      recordLastActivity,
    }),
    [
      hydrated,
      onboardingCompleted,
      language,
      location,
      accountMode,
      profile,
      familyAssistance,
      issueDrafts,
      recentGuides,
      checklistItems,
      lastActivity,
      completeOnboarding,
      resetOnboarding,
      setLanguage,
      setLocation,
      continueAsGuest,
      registerLocalProfile,
      clearLocalProfile,
      setFamilyAssistance,
      addIssueDraft,
      deleteIssueDraft,
      recordGuideVisit,
      toggleChecklistItem,
      resetChecklist,
      recordLastActivity,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
