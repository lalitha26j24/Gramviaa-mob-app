import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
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
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { SUPPORTED_LANGUAGES } from '@/constants/appConfig';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { getSpeechLocale } from '@/i18n/translations';
import { useApp } from '@/store/AppContext';
import { SupportedLanguageCode } from '@/types';
import { startReadAloud, stopReadAloud } from '@/utils/readAloud';
import { runSmartSearch } from '@/utils/smartSearchEngine';
import { isWebVoiceSearchSupported, startWebVoiceSearch } from '@/utils/voiceSearch';

const SAMPLE_TTS_TEXT: Record<SupportedLanguageCode, string> = {
  en: 'Welcome to Gramvia. Your Village, Your Rights, Your Digital Guide.',
  ta: 'Gramvia-க்கு வரவேற்கிறோம். உங்கள் கிராமம், உங்கள் உரிமைகள், உங்கள் டிஜிட்டல் வழிகாட்டி.',
  hi: 'Gramvia में आपका स्वागत है। आपका गाँव, आपके अधिकार, आपका डिजिटल मार्गदर्शक।',
};

const SPOKEN_SAMPLES: { lang: SupportedLanguageCode; label: string; query: string }[] = [
  { lang: 'en', label: 'EN: “house ownership”', query: 'house ownership' },
  { lang: 'ta', label: 'TA: “வீட்டு வரி”', query: 'வீட்டு வரி' },
  { lang: 'hi', label: 'HI: “ग्राम सभा”', query: 'ग्राम सभा' },
  { lang: 'ta', label: 'TA: “குடிநீர்”', query: 'குடிநீர்' },
  { lang: 'hi', label: 'HI: “मनरेगा”', query: 'मनरेगा' },
];

const SPEECH_RATES: { label: string; value: number }[] = [
  { label: 'Slow (0.8x)', value: 0.8 },
  { label: 'Normal (0.95x)', value: 0.95 },
  { label: 'Fast (1.15x)', value: 1.15 },
];

export function VoiceAssistanceScreen() {
  const router = useRouter();
  const { language, setLanguage, recordGuideVisit } = useApp();

  const [speechRate, setSpeechRate] = useState(0.95);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsText, setTtsText] = useState(SAMPLE_TTS_TEXT[language]);
  const [ttsNotice, setTtsNotice] = useState('');

  const [listening, setListening] = useState(false);
  const [sttText, setSttText] = useState('');
  const [sttNotice, setSttNotice] = useState('');
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const voiceMatches = sttText.trim() ? runSmartSearch(sttText, { limit: 4 }) : [];

  const handleLanguageChange = (nextLang: SupportedLanguageCode) => {
    stopReadAloud();
    setIsSpeaking(false);
    setLanguage(nextLang);
    setTtsText(SAMPLE_TTS_TEXT[nextLang]);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stopReadAloud();
      setIsSpeaking(false);
      setTtsNotice('Speech stopped.');
      return;
    }
    setIsSpeaking(true);
    setTtsNotice(`Speaking in ${getSpeechLocale(language)} at ${speechRate}x...`);
    startReadAloud(ttsText, {
      language,
      rate: speechRate,
      onDone: () => {
        setIsSpeaking(false);
        setTtsNotice('');
      },
      onError: () => {
        setIsSpeaking(false);
        setTtsNotice('Text-to-Speech is unavailable on this device.');
      },
    });
  };

  const handleStartStt = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      setSttNotice('Listening stopped.');
      return;
    }

    if (isWebVoiceSearchSupported()) {
      setListening(true);
      setSttNotice(`Listening in ${getSpeechLocale(language)}...`);
      recognitionRef.current = startWebVoiceSearch({
        language,
        onTranscript: (transcript) => {
          setSttText(transcript);
          setSttNotice(`Captured: “${transcript}”`);
        },
        onError: (msg) => setSttNotice(msg),
        onEnd: () => setListening(false),
      });
    } else {
      setSttNotice(
        'Native microphone capture requires a speech-recognition build. Use your keyboard microphone or tap a spoken-phrase example below.',
      );
    }
  };

  const header = (
    <AppHeader
      title="Voice & Language"
      subtitle="English • தமிழ் • हिन्दी"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="official"
        icon="language-outline"
        title="Multilingual & Voice Assistance"
        message="Switch Gramvia between English, Tamil (தமிழ்), and Hindi (हिन्दी). Includes Speech-to-Text voice search, Text-to-Speech playback with speed controls, and read-aloud guides."
      />

      {/* 1. Language Selection */}
      <SectionHeader
        title="1. Choose Language"
        subtitle={`Active speech locale: ${getSpeechLocale(language)}`}
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          {SUPPORTED_LANGUAGES.map((item) => (
            <AppButton
              key={item.code}
              label={`${item.nativeLabel} (${item.label})`}
              variant={language === item.code ? 'primary' : 'outline'}
              size="sm"
              onPress={() => handleLanguageChange(item.code)}
            />
          ))}
        </View>
      </AppCard>

      {/* 2. Text-to-Speech (TTS) */}
      <SectionHeader
        title="2. Text-to-Speech (Read Aloud)"
        subtitle="Test pronunciation and preferred reading speed"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          {SPEECH_RATES.map((rate) => (
            <AppButton
              key={rate.label}
              label={rate.label}
              size="sm"
              variant={speechRate === rate.value ? 'secondary' : 'outline'}
              onPress={() => setSpeechRate(rate.value)}
            />
          ))}
        </View>
        <AppInput
          label="Text to Read Aloud"
          value={ttsText}
          onChangeText={setTtsText}
          multiline
          numberOfLines={3}
        />
        <AppButton
          label={isSpeaking ? 'Stop Speaking' : 'Play Text-to-Speech'}
          variant={isSpeaking ? 'danger' : 'primary'}
          leftIcon={isSpeaking ? 'stop-circle-outline' : 'volume-high-outline'}
          onPress={handleSpeak}
        />
        {ttsNotice ? (
          <AppText variant="caption" color="secondary" accessibilityLiveRegion="polite">
            {ttsNotice}
          </AppText>
        ) : null}
      </AppCard>

      {/* 3. Speech-to-Text & Voice Search */}
      <SectionHeader
        title="3. Speech-to-Text & Voice Search"
        subtitle="Speak or tap a phrase in English, Tamil, or Hindi"
      />
      <AppCard variant="elevated">
        <AppButton
          label={listening ? 'Stop Microphone' : 'Start Speech-to-Text'}
          variant={listening ? 'danger' : 'secondary'}
          leftIcon={listening ? 'stop-circle-outline' : 'mic-outline'}
          onPress={handleStartStt}
        />
        {sttNotice ? (
          <InfoCallout variant="info" title="Microphone Status" message={sttNotice} />
        ) : null}
        <View style={styles.chipRow}>
          {SPOKEN_SAMPLES.map((sample) => (
            <AppButton
              key={sample.label}
              label={sample.label}
              variant="outline"
              size="sm"
              onPress={() => {
                setSttText(sample.query);
                setSttNotice(`Matched phrase: “${sample.query}”`);
              }}
            />
          ))}
        </View>
        <AppInput
          label="Recognized / Spoken Query"
          placeholder="Transcript appears here..."
          value={sttText}
          onChangeText={setSttText}
          rightIcon={sttText ? 'close-circle' : undefined}
          rightIconAccessibilityLabel="Clear spoken query"
          onRightIconPress={() => setSttText('')}
        />
        {voiceMatches.length > 0 ? (
          <View style={styles.list}>
            <AppText variant="label" color="primary">
              Instant Voice Search Matches:
            </AppText>
            {voiceMatches.map((match) => (
              <AppCard
                key={match.id}
                variant="outlined"
                onPress={() => {
                  if (match.guideId) {
                    router.push(`/guides/${match.guideId}`);
                  } else {
                    router.push(match.route);
                  }
                }}
              >
                <StatusBadge label={match.typeLabel} variant="official" />
                <AppText variant="bodyStrong" color="brand">
                  {match.title}
                </AppText>
                <AppText variant="caption" color="secondary">
                  {match.subtitle}
                </AppText>
              </AppCard>
            ))}
          </View>
        ) : null}
      </AppCard>

      {/* 4. Read-Aloud Guides */}
      <SectionHeader
        title="4. Read-Aloud Guides"
        subtitle="Open any interactive guide with narration and speed controls"
      />
      <View style={styles.list}>
        {INTERACTIVE_GUIDES.map((guide) => (
          <AppCard
            key={guide.id}
            variant="outlined"
            accessibilityLabel={`Read aloud guide: ${guide.title}`}
            onPress={() => {
              recordGuideVisit(guide.id, guide.title);
              router.push(`/guides/${guide.id}`);
            }}
          >
            <StatusBadge label="Read Aloud Ready" variant="guidance" icon="volume-high-outline" />
            <AppText variant="h3" color="brand">
              {guide.title}
            </AppText>
            <AppText variant="caption" color="secondary">
              {guide.category}
            </AppText>
          </AppCard>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 10,
  },
});
