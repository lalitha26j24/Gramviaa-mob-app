import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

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

const STORAGE_KEY = 'gramvia_app_state_v1';

interface PersistedSnapshot {
  onboardingCompleted: boolean;
  language: SupportedLanguageCode;
  location: SelectedLocation;
  accountMode: AccountMode;
  profile: UserProfile | null;
  familyAssistance: FamilyAssistanceState;
  issueDrafts: IssueDraft[];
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
  addIssueDraft: (draft: Omit<IssueDraft, 'id' | 'createdAt' | 'status'>) => void;
  deleteIssueDraft: (id: string) => void;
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
        if (parsed.language === 'en' || parsed.language === 'ta') {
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
      if (next.enabled && textScaleOption === 'small') {
        setTextScaleOption('large');
      } else if (next.enabled && textScaleOption === 'medium') {
        setTextScaleOption('large');
      }
    },
    [textScaleOption, setTextScaleOption],
  );

  const addIssueDraft = useCallback((draft: Omit<IssueDraft, 'id' | 'createdAt' | 'status'>) => {
    const next: IssueDraft = {
      ...draft,
      id: `draft-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'draft_local',
    };
    setIssueDrafts((prev) => [next, ...prev]);
  }, []);

  const deleteIssueDraft = useCallback((id: string) => {
    setIssueDrafts((prev) => prev.filter((item) => item.id !== id));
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
