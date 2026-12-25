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
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { OFFLINE_FAQ_PROMPTS } from '@/data/services';
import {
  createUserMessage,
  generateAssistantReply,
  generateWelcomeMessage,
} from '@/services/aiAssistantService';
import { useTheme } from '@/theme';
import { ChatMessage } from '@/types/assistant';
import { openExternalUrl } from '@/utils/links';
import { startReadAloud, stopReadAloud } from '@/utils/readAloud';

const QUICK_PROMPTS = [
  'Documents for house ownership transfer',
  'Schemes for farmers',
  'How to report streetlight issue?',
  'வீட்டு வரி பெயர் மாற்றம்',
];

export function AssistantScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [messages, setMessages] = useState<ChatMessage[]>(() => [generateWelcomeMessage()]);
  const [inputText, setInputText] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const sendQuestion = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMsg = createUserMessage(trimmed);
    const reply = generateAssistantReply(trimmed);
    setMessages((prev) => [...prev, userMsg, reply]);
    setInputText('');
  };

  const handleToggleSpeak = (msg: ChatMessage) => {
    if (speakingId === msg.id) {
      stopReadAloud();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(msg.id);
    startReadAloud([msg.title, msg.text].filter(Boolean).join('. '), {
      onDone: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

  const handleClearChat = () => {
    stopReadAloud();
    setSpeakingId(null);
    setMessages([generateWelcomeMessage()]);
  };

  const header = (
    <AppHeader
      title="AI Assistant"
      subtitle="Grounded offline guidance • English & தமிழ்"
      rightIcon="refresh-outline"
      rightAccessibilityLabel="Clear chat history"
      onRightPress={handleClearChat}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="official"
        icon="sparkles-outline"
        title="Honest Assistant Status"
        message="Live external AI API integration will connect in a dedicated backend phase. Replies below are generated from Gramvia’s verified offline services, schemes, checklists, and official portal references — zero fabricated answers."
      />

      {/* Quick Prompts */}
      <SectionHeader title="Quick Suggestions" subtitle="Tap a prompt to ask in English or தமிழ்" />
      <View style={styles.chipRow}>
        {QUICK_PROMPTS.map((prompt) => (
          <AppButton
            key={prompt}
            label={prompt}
            variant="outline"
            size="sm"
            onPress={() => sendQuestion(prompt)}
          />
        ))}
      </View>

      {/* Conversation Thread */}
      <SectionHeader
        title="Conversation"
        subtitle={`${messages.length} message${messages.length === 1 ? '' : 's'}`}
      />
      <View style={styles.thread}>
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <AppCard
              key={msg.id}
              variant={isUser ? 'filled' : 'elevated'}
              style={
                isUser
                  ? {
                      alignSelf: 'flex-end',
                      maxWidth: '88%',
                      backgroundColor: theme.colors.secondarySoft,
                      borderColor: theme.colors.secondary,
                    }
                  : { alignSelf: 'stretch' }
              }
            >
              <View style={styles.msgMeta}>
                <StatusBadge
                  label={isUser ? 'You' : 'Gramvia Assistant'}
                  variant={isUser ? 'info' : 'official'}
                  icon={isUser ? 'person-outline' : 'sparkles-outline'}
                />
                <AppText variant="caption" color="muted">
                  {msg.timestamp}
                </AppText>
              </View>

              {msg.title ? (
                <AppText variant="h3" color="brand">
                  {msg.title}
                </AppText>
              ) : null}

              <AppText variant="body" color="primary">
                {msg.text}
              </AppText>

              {msg.schemes && msg.schemes.length > 0 ? (
                <View style={styles.sectionBlock}>
                  <AppText variant="label" color="primary">
                    Recommended Schemes:
                  </AppText>
                  {msg.schemes.map((scheme) => (
                    <AppCard key={scheme.id} variant="outlined">
                      <StatusBadge label={scheme.levelLabel} variant="guidance" />
                      <AppText variant="bodyStrong" color="brand">
                        {scheme.name}
                      </AppText>
                      <AppText variant="caption" color="secondary">
                        {scheme.summary}
                      </AppText>
                    </AppCard>
                  ))}
                  <AppButton
                    label="Open Scheme Finder"
                    size="sm"
                    variant="secondary"
                    onPress={() => router.push('/schemes')}
                  />
                </View>
              ) : null}

              {msg.checklist && msg.checklist.length > 0 ? (
                <View style={styles.sectionBlock}>
                  <AppText variant="label" color="primary">
                    Generated Checklist:
                  </AppText>
                  {msg.checklist.map((item) => (
                    <AppText key={item} variant="caption" color="secondary">
                      ☐ {item}
                    </AppText>
                  ))}
                </View>
              ) : null}

              {msg.references && msg.references.length > 0 ? (
                <View style={styles.sectionBlock}>
                  <AppText variant="label" color="primary">
                    Verified References:
                  </AppText>
                  <View style={styles.chipRow}>
                    {msg.references.map((ref) => (
                      <AppButton
                        key={`${msg.id}-${ref.url}`}
                        label={ref.label}
                        variant="outline"
                        size="sm"
                        leftIcon="open-outline"
                        onPress={() => openExternalUrl(ref.url)}
                      />
                    ))}
                  </View>
                </View>
              ) : null}

              {!isUser ? (
                <View style={styles.msgFooter}>
                  {msg.sourceNote ? (
                    <AppText variant="caption" color="muted" style={styles.sourceNote}>
                      {msg.sourceNote}
                    </AppText>
                  ) : null}
                  <AppButton
                    label={speakingId === msg.id ? 'Stop' : 'Read'}
                    variant="ghost"
                    size="sm"
                    leftIcon={speakingId === msg.id ? 'stop-circle-outline' : 'volume-high-outline'}
                    onPress={() => handleToggleSpeak(msg)}
                  />
                </View>
              ) : null}
            </AppCard>
          );
        })}
      </View>

      {/* Ask Input */}
      <AppCard variant="elevated">
        <AppInput
          label="Ask Gramvia Assistant"
          placeholder="Ask about a service, scheme, document, or Tamil query..."
          value={inputText}
          onChangeText={setInputText}
          leftIcon="chatbubble-ellipses-outline"
          rightIcon={inputText ? 'close-circle' : undefined}
          rightIconAccessibilityLabel="Clear question"
          onRightIconPress={() => setInputText('')}
          helperText="Do not share Aadhaar numbers, OTPs, or banking details."
        />
        <AppButton
          label="Send Question"
          leftIcon="send-outline"
          onPress={() => sendQuestion(inputText)}
          disabled={!inputText.trim()}
          fullWidth
        />
      </AppCard>

      {/* Offline FAQs (quick ask) */}
      <SectionHeader title="Common Questions" subtitle="Tap a verified FAQ to ask it in chat" />
      <View style={styles.promptList}>
        {OFFLINE_FAQ_PROMPTS.map((item) => (
          <AppButton
            key={item.id}
            label={item.question}
            variant="outline"
            size="sm"
            fullWidth
            onPress={() => sendQuestion(item.question)}
          />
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
  thread: {
    gap: 12,
  },
  msgMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionBlock: {
    gap: 6,
    paddingTop: 6,
  },
  msgFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: 4,
  },
  sourceNote: {
    flex: 1,
  },
  promptList: {
    gap: 8,
  },
});
