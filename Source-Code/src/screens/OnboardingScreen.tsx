import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  GramviaLogo,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { LocationSelector } from '@/components/LocationSelector';
import { APP_CONFIG, CORE_PILLARS, SUPPORTED_LANGUAGES } from '@/constants/appConfig';
import { useApp } from '@/store/AppContext';
import {
  TEXT_SCALE_LABELS,
  TEXT_SCALE_MULTIPLIERS,
  TextScaleOption,
  THEME_MODE_LABELS,
  ThemeMode,
  useTheme,
} from '@/theme';

export interface OnboardingScreenProps {
  onComplete: () => void;
}

const TEXT_SIZES: TextScaleOption[] = ['small', 'medium', 'large', 'extraLarge'];
const THEME_MODES: ThemeMode[] = ['light', 'dark', 'highContrast'];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { mode, setMode, textScaleOption, setTextScaleOption, theme } = useTheme();
  const {
    language,
    setLanguage,
    t,
    location,
    setLocation,
    continueAsGuest,
    registerLocalProfile,
    completeOnboarding,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showRegister, setShowRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [nameError, setNameError] = useState('');

  const handleGuestFinish = () => {
    continueAsGuest();
    completeOnboarding();
    onComplete();
  };

  const handleRegisterFinish = () => {
    if (fullName.trim().length < 2) {
      setNameError('Please enter your name (at least 2 characters) or continue as Guest.');
      return;
    }
    setNameError('');
    registerLocalProfile({
      fullName: fullName.trim(),
      contact: contact.trim() || undefined,
    });
    completeOnboarding();
    onComplete();
  };

  const header = (
    <AppHeader
      title={APP_CONFIG.name}
      subtitle={`Step ${step} of 3`}
      leading={<GramviaLogo size={36} />}
      onBackPress={step > 1 ? () => setStep((s) => (s - 1) as 1 | 2 | 3) : undefined}
    />
  );

  const footer = (
    <View
      style={[
        styles.footer,
        {
          backgroundColor: theme.colors.surfaceElevated,
          borderTopColor: theme.colors.border,
          borderTopWidth: theme.borderWidth,
        },
      ]}
    >
      <View style={styles.stepDots} accessibilityLabel={`Onboarding step ${step} of 3`}>
        {[1, 2, 3].map((dot) => (
          <View
            key={dot}
            style={[
              styles.dot,
              {
                width: dot === step ? 24 : 8,
                backgroundColor: dot === step ? theme.colors.primary : theme.colors.border,
              },
            ]}
          />
        ))}
      </View>

      {step < 3 ? (
        <View style={styles.footerButtons}>
          <AppButton
            label={t.common.continueAsGuest}
            variant="ghost"
            size="sm"
            onPress={handleGuestFinish}
          />
          <AppButton
            label={t.common.next}
            rightIcon="arrow-forward"
            onPress={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
          />
        </View>
      ) : (
        <View style={styles.footerButtons}>
          <AppButton
            label={t.common.continueAsGuest}
            variant="outline"
            onPress={handleGuestFinish}
          />
          <AppButton
            label={showRegister ? t.common.save : t.common.finish}
            rightIcon="checkmark"
            onPress={showRegister ? handleRegisterFinish : handleGuestFinish}
          />
        </View>
      )}
    </View>
  );

  return (
    <ScreenContainer header={header} footer={footer}>
      {step === 1 ? (
        <>
          <View
            style={[
              styles.hero,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radii.xl,
                padding: theme.spacing.xxl,
              },
              theme.shadows.lg,
            ]}
          >
            <GramviaLogo size={72} />
            <AppText
              variant="display"
              style={{ color: theme.colors.onPrimary }}
              accessibilityRole="header"
            >
              {t.onboarding.step1Title}
            </AppText>
            <AppText variant="body" style={{ color: theme.colors.onPrimary, opacity: 0.94 }}>
              {t.onboarding.step1Subtitle}
            </AppText>
            <StatusBadge
              label="No Registration Required"
              variant="guidance"
              icon="lock-open-outline"
            />
          </View>

          <InfoCallout
            variant="guidance"
            title="Citizen Guidance Positioning"
            message={t.common.officialPortalNote}
          />

          <SectionHeader title="How Gramvia Helps You" />
          <View style={styles.pillarList}>
            {CORE_PILLARS.map((pillar) => (
              <AppCard key={pillar.id} variant="outlined">
                <AppText variant="h3" color="brand">
                  {pillar.title}
                </AppText>
                <AppText variant="body" color="secondary">
                  {pillar.description}
                </AppText>
              </AppCard>
            ))}
          </View>
        </>
      ) : null}

      {step === 2 ? (
        <>
          <SectionHeader title={t.onboarding.step2Title} subtitle={t.onboarding.step2Subtitle} />

          <AppCard variant="elevated">
            <AppText variant="h3" color="brand">
              {t.profile.languageLabel}
            </AppText>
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

          <AppCard variant="elevated">
            <AppText variant="h3" color="brand">
              {t.profile.textSizeLabel} ({Math.round(TEXT_SCALE_MULTIPLIERS[textScaleOption] * 100)}
              %)
            </AppText>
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
            <AppText variant="body" color="secondary">
              Sample text: Attend your Village Panchayat Gram Sabha meeting to raise local water,
              road, and streetlight issues.
            </AppText>
          </AppCard>

          <AppCard variant="elevated">
            <AppText variant="h3" color="brand">
              {t.profile.themeLabel}
            </AppText>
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
        </>
      ) : null}

      {step === 3 ? (
        <>
          <SectionHeader title={t.onboarding.step3Title} subtitle={t.onboarding.step3Subtitle} />

          <LocationSelector value={location} onChange={setLocation} />

          <AppCard variant="elevated">
            <SectionHeader
              title="Optional Local Profile"
              subtitle="Skip anytime — essential guides work in Guest Access"
            />
            <View style={styles.wrapRow}>
              <AppButton
                label="Continue as Guest"
                variant={!showRegister ? 'primary' : 'outline'}
                size="sm"
                leftIcon="person-outline"
                onPress={() => {
                  setShowRegister(false);
                  setNameError('');
                }}
              />
              <AppButton
                label="Register Local Profile"
                variant={showRegister ? 'secondary' : 'outline'}
                size="sm"
                leftIcon="person-add-outline"
                onPress={() => setShowRegister(true)}
              />
            </View>

            {showRegister ? (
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
                  leftIcon="person-outline"
                  required
                />
                <AppInput
                  label="Phone or Email (Optional)"
                  placeholder="For local profile display only"
                  value={contact}
                  onChangeText={setContact}
                  leftIcon="call-outline"
                  helperText="Do not enter Aadhaar, OTP, or banking details."
                />
              </View>
            ) : (
              <AppText variant="caption" color="secondary">
                Guest Access opens Home, Services, AI Help, Report Drafts, and Activity immediately.
              </AppText>
            )}
          </AppCard>
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 12,
    alignItems: 'flex-start',
  },
  pillarList: {
    gap: 10,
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
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  stepDots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  footerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
});
