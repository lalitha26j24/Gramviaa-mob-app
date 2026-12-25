import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { CitizenFeedbackCard } from '@/components/CitizenFeedbackCard';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { LocationSelector } from '@/components/LocationSelector';
import { SUPPORTED_LANGUAGES } from '@/constants/appConfig';
import { useApp } from '@/store/AppContext';
import {
  TEXT_SCALE_LABELS,
  TEXT_SCALE_MULTIPLIERS,
  TextScaleOption,
  THEME_MODE_LABELS,
  ThemeMode,
  useTheme,
} from '@/theme';

const TEXT_SIZES: TextScaleOption[] = ['small', 'medium', 'large', 'extraLarge'];
const THEME_MODES: ThemeMode[] = ['light', 'dark', 'highContrast'];

export function ProfileScreen() {
  const router = useRouter();
  const { mode, setMode, textScaleOption, setTextScaleOption } = useTheme();
  const {
    language,
    setLanguage,
    t,
    location,
    setLocation,
    accountMode,
    profile,
    registerLocalProfile,
    clearLocalProfile,
    familyAssistance,
    setFamilyAssistance,
    resetOnboarding,
  } = useApp();

  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [fullName, setFullName] = useState(profile?.fullName ?? '');
  const [contact, setContact] = useState(profile?.contact ?? '');
  const [villageNote, setVillageNote] = useState(profile?.preferredVillageNote ?? '');
  const [nameError, setNameError] = useState('');
  const [assistingInput, setAssistingInput] = useState(familyAssistance.assistingLabel);

  const handleSaveProfile = () => {
    if (fullName.trim().length < 2) {
      setNameError('Please enter your name (at least 2 characters).');
      return;
    }
    setNameError('');
    registerLocalProfile({
      fullName: fullName.trim(),
      contact: contact.trim() || undefined,
      preferredVillageNote: villageNote.trim() || undefined,
    });
    setShowRegisterForm(false);
  };

  const handleReplayOnboarding = () => {
    resetOnboarding();
    router.push('/onboarding');
  };

  const header = <AppHeader title={t.profile.title} subtitle={t.profile.subtitle} />;

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <AppCard variant="elevated">
        <View style={styles.badgeRow}>
          <StatusBadge
            label={
              accountMode === 'registered' && profile
                ? t.common.registeredLocal
                : t.common.guestMode
            }
            variant={accountMode === 'registered' ? 'official' : 'guidance'}
            icon="person-outline"
          />
          {familyAssistance.enabled ? (
            <StatusBadge label="Family Assist ON" variant="success" icon="people" />
          ) : null}
        </View>

        {accountMode === 'registered' && profile ? (
          <>
            <AppText variant="h2" color="brand">
              {profile.fullName}
            </AppText>
            {profile.contact ? (
              <AppText variant="caption" color="secondary">
                Contact: {profile.contact}
              </AppText>
            ) : null}
            {profile.preferredVillageNote ? (
              <AppText variant="caption" color="secondary">
                Village note: {profile.preferredVillageNote}
              </AppText>
            ) : null}
            <View style={styles.wrapRow}>
              <AppButton
                label="Edit Profile"
                size="sm"
                variant="outline"
                onPress={() => {
                  setFullName(profile.fullName);
                  setContact(profile.contact ?? '');
                  setVillageNote(profile.preferredVillageNote ?? '');
                  setShowRegisterForm(true);
                }}
              />
              <AppButton
                label="Switch to Guest"
                size="sm"
                variant="ghost"
                onPress={() => {
                  clearLocalProfile();
                  setShowRegisterForm(false);
                }}
              />
            </View>
          </>
        ) : (
          <>
            <AppText variant="h3" color="primary">
              Using Guest Access
            </AppText>
            <AppText variant="body" color="secondary">
              Essential Gramvia guides work without an account. Create an optional local profile if
              you want your name and contact note saved on this device.
            </AppText>
            <AppButton
              label="Register Optional Local Profile"
              variant="secondary"
              size="sm"
              leftIcon="person-add-outline"
              onPress={() => setShowRegisterForm((prev) => !prev)}
            />
          </>
        )}

        {showRegisterForm ? (
          <View style={styles.form}>
            <AppInput
              label="Full Name"
              placeholder="Enter your name"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                if (nameError) setNameError('');
              }}
              errorText={nameError || undefined}
              required
            />
            <AppInput
              label="Phone or Email (Optional)"
              placeholder="Saved locally on this device only"
              value={contact}
              onChangeText={setContact}
              helperText="Never enter Aadhaar, OTP, or banking details."
            />
            <AppInput
              label="Village / Ward Note (Optional)"
              placeholder="e.g., Ward 4, East Street"
              value={villageNote}
              onChangeText={setVillageNote}
            />
            <View style={styles.wrapRow}>
              <AppButton label="Save Local Profile" size="sm" onPress={handleSaveProfile} />
              <AppButton
                label="Cancel"
                size="sm"
                variant="ghost"
                onPress={() => setShowRegisterForm(false)}
              />
            </View>
          </View>
        ) : null}
      </AppCard>

      <SectionHeader title={t.profile.familyModeTitle} subtitle={t.profile.familyModeDesc} />
      <AppCard variant="elevated">
        <AppInput
          label="Person You Are Helping (Optional)"
          placeholder="e.g., Father, Grandmother, Neighbor"
          value={assistingInput}
          onChangeText={(text) => {
            setAssistingInput(text);
            if (familyAssistance.enabled) {
              setFamilyAssistance({ enabled: true, assistingLabel: text });
            }
          }}
          leftIcon="people-outline"
        />
        <AppButton
          label={
            familyAssistance.enabled
              ? 'Turn Off Family Assistance Mode'
              : 'Enable Family Assistance Mode'
          }
          variant={familyAssistance.enabled ? 'outline' : 'primary'}
          leftIcon="people"
          onPress={() =>
            setFamilyAssistance({
              enabled: !familyAssistance.enabled,
              assistingLabel: assistingInput.trim(),
            })
          }
        />
      </AppCard>

      <SectionHeader title={t.profile.languageLabel} />
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          {SUPPORTED_LANGUAGES.map((item) => (
            <AppButton
              key={item.code}
              label={`${item.nativeLabel} (${item.label})`}
              variant={language === item.code ? 'primary' : 'outline'}
              size="sm"
              onPress={() => setLanguage(item.code)}
            />
          ))}
        </View>
      </AppCard>

      <SectionHeader
        title={t.profile.textSizeLabel}
        subtitle={`Current scale: ${Math.round(TEXT_SCALE_MULTIPLIERS[textScaleOption] * 100)}%`}
      />
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          {TEXT_SIZES.map((option) => (
            <AppButton
              key={option}
              label={TEXT_SCALE_LABELS[option]}
              variant={textScaleOption === option ? 'secondary' : 'outline'}
              size="sm"
              onPress={() => setTextScaleOption(option)}
            />
          ))}
        </View>
      </AppCard>

      <SectionHeader title={t.profile.themeLabel} />
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          {THEME_MODES.map((option) => (
            <AppButton
              key={option}
              label={THEME_MODE_LABELS[option]}
              variant={mode === option ? 'primary' : 'outline'}
              size="sm"
              onPress={() => setMode(option)}
            />
          ))}
        </View>
      </AppCard>

      <LocationSelector value={location} onChange={setLocation} />

      <CitizenFeedbackCard />

      <InfoCallout
        variant="official"
        icon="shield-checkmark-outline"
        title="Privacy Commitment"
        message="Gramvia never collects or stores Aadhaar numbers, OTPs, or banking credentials. Preferences and drafts on this screen are stored locally on your device."
      />

      <AppButton
        label="Open Offline Vault & Family Profiles"
        variant="primary"
        leftIcon="people-outline"
        onPress={() => router.push('/offline-family')}
        fullWidth
      />

      <AppButton
        label="Open Accessibility & Performance"
        variant="secondary"
        leftIcon="accessibility-outline"
        onPress={() => router.push('/accessibility')}
        fullWidth
      />

      <AppButton
        label="Open Voice & Language Hub"
        variant="secondary"
        leftIcon="mic-outline"
        onPress={() => router.push('/voice-assist')}
        fullWidth
      />

      <AppButton
        label="Open Admin Dashboard"
        variant="outline"
        leftIcon="shield-checkmark-outline"
        onPress={() => router.push('/admin')}
        fullWidth
      />

      <AppButton
        label="Open Backend & Integrations"
        variant="outline"
        leftIcon="server-outline"
        onPress={() => router.push('/integrations')}
        fullWidth
      />

      <AppButton
        label={t.profile.replayOnboarding}
        variant="outline"
        leftIcon="refresh-outline"
        onPress={handleReplayOnboarding}
        fullWidth
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  form: {
    gap: 12,
    marginTop: 4,
  },
});
