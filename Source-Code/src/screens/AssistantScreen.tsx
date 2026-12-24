import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { OFFLINE_FAQ_PROMPTS } from '@/data/services';

export function AssistantScreen() {
  const [selectedId, setSelectedId] = useState<string>(OFFLINE_FAQ_PROMPTS[0].id);
  const selected =
    OFFLINE_FAQ_PROMPTS.find((item) => item.id === selectedId) ?? OFFLINE_FAQ_PROMPTS[0];

  const header = (
    <AppHeader
      title="AI Assistant"
      subtitle="Offline FAQ guidance active (live AI connects later)"
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="official"
        icon="sparkles-outline"
        title="Honest Assistant Status"
        message="Live AI API integration will be added in a dedicated backend phase. Until then, use these verified offline citizen FAQs below — no fabricated answers."
      />

      <SectionHeader
        title="Common Questions"
        subtitle="Tap a question to read clear offline guidance"
      />

      <View style={styles.promptList}>
        {OFFLINE_FAQ_PROMPTS.map((item) => (
          <AppButton
            key={item.id}
            label={item.question}
            variant={selectedId === item.id ? 'primary' : 'outline'}
            size="sm"
            fullWidth
            onPress={() => setSelectedId(item.id)}
          />
        ))}
      </View>

      <AppCard variant="elevated">
        <StatusBadge label="Offline Guidance" variant="guidance" icon="help-circle-outline" />
        <AppText variant="h3" color="brand">
          {selected.question}
        </AppText>
        <AppText variant="body" color="primary">
          {selected.answer}
        </AppText>
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  promptList: {
    gap: 8,
  },
});
