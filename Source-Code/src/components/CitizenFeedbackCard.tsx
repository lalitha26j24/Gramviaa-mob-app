import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppInput, AppText, InfoCallout, SectionHeader } from '@/components';
import {
  containsSensitiveCitizenData,
  createAdminId,
  createLocalTimestamp,
  loadAdminStore,
  saveAdminStore,
} from '@/services/adminService';
import { AdminFeedbackItem } from '@/types/admin';

const CATEGORIES: { id: AdminFeedbackItem['category']; label: string }[] = [
  { id: 'accuracy', label: 'Accuracy' },
  { id: 'translation', label: 'Translation' },
  { id: 'usability', label: 'Usability' },
  { id: 'feature', label: 'Idea' },
];

export function CitizenFeedbackCard() {
  const [category, setCategory] = useState<AdminFeedbackItem['category']>('accuracy');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [savedNote, setSavedNote] = useState('');

  const handleSubmit = async () => {
    setErrorText('');
    setSavedNote('');

    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setErrorText('Please enter at least 5 characters of feedback.');
      return;
    }
    if (containsSensitiveCitizenData(trimmed)) {
      setErrorText('Please remove Aadhaar, OTP, or banking details before saving feedback.');
      return;
    }

    const store = await loadAdminStore();
    await saveAdminStore({
      ...store,
      feedbackItems: [
        {
          id: createAdminId('fb'),
          category,
          message: trimmed,
          status: 'new',
          createdAt: createLocalTimestamp(),
        },
        ...store.feedbackItems,
      ],
    });

    setMessage('');
    setSavedNote(
      'Feedback saved locally to the review queue. Thank you for helping improve Gramvia!',
    );
  };

  return (
    <View style={styles.container}>
      <SectionHeader
        title="Citizen Feedback"
        subtitle="Suggest guide corrections or translation improvements (stored locally)"
      />
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          {CATEGORIES.map((item) => (
            <AppButton
              key={item.id}
              label={item.label}
              size="sm"
              variant={category === item.id ? 'secondary' : 'outline'}
              onPress={() => setCategory(item.id)}
            />
          ))}
        </View>
        <AppInput
          label="Your Feedback"
          placeholder="e.g., Clarify required proof for house tax update"
          value={message}
          onChangeText={(text) => {
            setMessage(text);
            if (errorText) setErrorText('');
          }}
          errorText={errorText || undefined}
          multiline
          helperText="Never include Aadhaar, OTP, or banking details."
        />
        <AppButton
          label="Save Citizen Feedback"
          leftIcon="chatbubble-ellipses-outline"
          size="sm"
          onPress={() => {
            void handleSubmit();
          }}
        />
        {savedNote ? (
          <InfoCallout variant="info" title="Feedback Recorded" message={savedNote} />
        ) : (
          <AppText variant="caption" color="muted">
            Feedback is stored locally on this device and visible inside the Admin Dashboard queue.
          </AppText>
        )}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
