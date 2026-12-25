import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  IconName,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { ISSUE_CATEGORIES } from '@/data/services';
import { useApp } from '@/store/AppContext';
import { IssueCategory } from '@/types';

export function ReportIssuesScreen() {
  const router = useRouter();
  const { location, addIssueDraft } = useApp();
  const [category, setCategory] = useState<IssueCategory>('drinking_water');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errorText, setErrorText] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  const handleSaveDraft = () => {
    if (title.trim().length < 4) {
      setErrorText('Please enter a short issue title (at least 4 characters).');
      setSavedMessage('');
      return;
    }
    if (description.trim().length < 10) {
      setErrorText('Please describe the problem briefly (at least 10 characters).');
      setSavedMessage('');
      return;
    }

    setErrorText('');
    addIssueDraft({
      category,
      title: title.trim(),
      description: description.trim(),
      locationLabel: `${location.localBodyName}, ${location.districtName}`,
    });
    setTitle('');
    setDescription('');
    setSavedMessage(
      'Draft saved on this device under My Activity. Remember: this has NOT been officially submitted to any government portal.',
    );
  };

  const header = (
    <AppHeader
      title="Report Issues"
      subtitle={`Prepare a local draft for ${location.localBodyName}`}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="warning"
        title="Draft Preparation Only"
        message="Saving here creates an offline draft on your device to help you prepare a complaint for your Panchayat Office, Gram Sabha, or official portal. Gramvia never claims an official complaint was submitted without verified confirmation."
      />

      <SectionHeader title="1. Choose Issue Category" />
      <View style={styles.chipRow}>
        {ISSUE_CATEGORIES.map((item) => (
          <AppButton
            key={item.key}
            label={item.label}
            leftIcon={item.icon as IconName}
            size="sm"
            variant={category === item.key ? 'primary' : 'outline'}
            onPress={() => setCategory(item.key)}
          />
        ))}
      </View>

      <SectionHeader title="2. Describe the Problem" />
      <AppCard variant="elevated">
        <AppInput
          label="Issue Title"
          placeholder="e.g., Streetlight not working on East Street"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errorText) setErrorText('');
            if (savedMessage) setSavedMessage('');
          }}
          required
        />
        <AppInput
          label="Details & Landmark"
          placeholder="Mention street/ward name and how long the issue has lasted"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            if (errorText) setErrorText('');
            if (savedMessage) setSavedMessage('');
          }}
          multiline
          numberOfLines={4}
          errorText={errorText || undefined}
          helperText="Do not include Aadhaar, OTP, or bank account details."
          required
        />
        <StatusBadge
          label={`Location: ${location.localBodyName}, ${location.districtName}`}
          variant="info"
          icon="location-outline"
        />
        <AppButton
          label="Save Draft Locally"
          leftIcon="save-outline"
          onPress={handleSaveDraft}
          fullWidth
        />
      </AppCard>

      {savedMessage ? (
        <InfoCallout variant="success" title="Draft Saved Locally" message={savedMessage} />
      ) : null}

      <AppButton
        label="Generate Complaint Letter / PDF"
        variant="secondary"
        leftIcon="document-text-outline"
        onPress={() => router.push('/prepare?type=complaint')}
        fullWidth
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
