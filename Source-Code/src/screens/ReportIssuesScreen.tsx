import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  IconName,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { ISSUE_CATEGORIES } from '@/data/services';
import {
  captureDocumentWithCamera,
  pickDocumentFromGallery,
} from '@/services/documentScannerService';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme';
import { IssueCategory, IssueCoordinates } from '@/types';
import { findSimilarLocalDrafts } from '@/utils/duplicateComplaintDetector';
import { captureCurrentGpsLocation, formatCoordinates } from '@/utils/issueReporting';
import { openExternalUrl } from '@/utils/links';

const MAX_PHOTOS = 3;

export function ReportIssuesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { location, issueDrafts, addIssueDraft } = useApp();

  const [category, setCategory] = useState<IssueCategory>('roads');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [landmark, setLandmark] = useState('');
  const [photoUris, setPhotoUris] = useState<string[]>([]);
  const [coordinates, setCoordinates] = useState<IssueCoordinates | undefined>(undefined);
  const [mediaNotice, setMediaNotice] = useState('');
  const [locationNotice, setLocationNotice] = useState('');
  const [errorText, setErrorText] = useState('');
  const [lastRefId, setLastRefId] = useState('');

  const similarDrafts = useMemo(
    () =>
      findSimilarLocalDrafts(
        {
          category,
          title,
          description,
          landmark,
        },
        issueDrafts,
      ),
    [category, title, description, landmark, issueDrafts],
  );

  const handleAddPhotoCamera = async () => {
    if (photoUris.length >= MAX_PHOTOS) {
      setMediaNotice(`Maximum ${MAX_PHOTOS} photographs per draft.`);
      return;
    }
    const res = await captureDocumentWithCamera();
    setMediaNotice(res.message);
    if (res.ok && res.uri) {
      setPhotoUris((prev) => [...prev, res.uri!]);
    }
  };

  const handleAddPhotoGallery = async () => {
    if (photoUris.length >= MAX_PHOTOS) {
      setMediaNotice(`Maximum ${MAX_PHOTOS} photographs per draft.`);
      return;
    }
    const res = await pickDocumentFromGallery();
    setMediaNotice(res.message);
    if (res.ok && res.uri) {
      setPhotoUris((prev) => [...prev, res.uri!]);
    }
  };

  const handleCaptureLocation = async () => {
    setLocationNotice('Requesting foreground location...');
    const res = await captureCurrentGpsLocation();
    setLocationNotice(res.message);
    if (res.ok && res.coordinates) {
      setCoordinates(res.coordinates);
    }
  };

  const handleSaveDraft = () => {
    if (title.trim().length < 4) {
      setErrorText('Please enter a short issue title (at least 4 characters).');
      setLastRefId('');
      return;
    }
    if (description.trim().length < 10) {
      setErrorText('Please describe the problem briefly (at least 10 characters).');
      setLastRefId('');
      return;
    }

    setErrorText('');
    const saved = addIssueDraft({
      category,
      title: title.trim(),
      description: description.trim(),
      landmark: landmark.trim() || undefined,
      locationLabel: `${location.localBodyName}, ${location.districtName}`,
      coordinates,
      photoUris: photoUris.length > 0 ? photoUris : undefined,
    });

    setTitle('');
    setDescription('');
    setLandmark('');
    setPhotoUris([]);
    setCoordinates(undefined);
    setMediaNotice('');
    setLocationNotice('');
    setLastRefId(saved.referenceId ?? saved.id);
  };

  const header = (
    <AppHeader title="Report Issues" subtitle={`Draft with photos, GPS & local ref ID`} />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="warning"
        title="Draft Preparation Only"
        message="Saving here creates an offline draft with a local reference ID (GV-DRF-...). Gramvia NEVER claims an official complaint was submitted without verified confirmation. Submit through your Panchayat Office or official portal."
      />

      {/* 1. Category */}
      <SectionHeader
        title="1. Choose Issue Category"
        subtitle="Roads, Water, Drainage, Streetlights, Garbage, Infrastructure"
      />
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

      {/* 2. Details */}
      <SectionHeader title="2. Describe the Problem" />
      <AppCard variant="elevated">
        <AppInput
          label="Issue Title"
          placeholder="e.g., Streetlight fault on East Street"
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (errorText) setErrorText('');
            if (lastRefId) setLastRefId('');
          }}
          required
        />
        <AppInput
          label="Details & Landmark"
          placeholder="Mention street/ward name, pole number, and how long it has lasted"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            if (errorText) setErrorText('');
            if (lastRefId) setLastRefId('');
          }}
          multiline
          numberOfLines={4}
          errorText={errorText || undefined}
          helperText="Do not include Aadhaar, OTP, or bank account details."
          required
        />
        <AppInput
          label="Nearest Landmark (Optional)"
          placeholder="e.g., Near Panchayat Primary School"
          value={landmark}
          onChangeText={setLandmark}
        />
      </AppCard>

      {/* 3. Photographs */}
      <SectionHeader
        title={`3. Attach Photographs (${photoUris.length}/${MAX_PHOTOS})`}
        subtitle="Camera/gallery permission requested only when tapped"
      />
      <AppCard variant="elevated">
        <View style={styles.chipRow}>
          <AppButton
            label="Take Photo"
            leftIcon="camera-outline"
            size="sm"
            variant="secondary"
            onPress={() => {
              void handleAddPhotoCamera();
            }}
          />
          <AppButton
            label="Choose Photo"
            leftIcon="image-outline"
            size="sm"
            variant="outline"
            onPress={() => {
              void handleAddPhotoGallery();
            }}
          />
        </View>
        {photoUris.length > 0 ? (
          <View style={styles.photoRow}>
            {photoUris.map((uri, idx) => (
              <View key={`${uri}-${idx}`} style={styles.photoTile}>
                <Image
                  source={{ uri }}
                  style={[
                    styles.photoThumb,
                    { borderRadius: theme.radii.sm, borderColor: theme.colors.border },
                  ]}
                  accessibilityLabel={`Attached issue photo ${idx + 1}`}
                />
                <AppButton
                  label="Remove"
                  size="sm"
                  variant="ghost"
                  onPress={() => setPhotoUris((prev) => prev.filter((_, i) => i !== idx))}
                />
              </View>
            ))}
          </View>
        ) : null}
        {mediaNotice ? (
          <AppText variant="caption" color="secondary">
            {mediaNotice}
          </AppText>
        ) : null}
      </AppCard>

      {/* 4. Location */}
      <SectionHeader
        title="4. Location Details"
        subtitle="Optional GPS coordinates attached only with your permission"
      />
      <AppCard variant="elevated">
        <StatusBadge
          label={`Local Body: ${location.localBodyName}, ${location.districtName}`}
          variant="info"
          icon="business-outline"
        />
        <View style={styles.chipRow}>
          <AppButton
            label="Use Current GPS Location"
            leftIcon="location-outline"
            size="sm"
            variant="outline"
            onPress={() => {
              void handleCaptureLocation();
            }}
          />
          {coordinates ? (
            <AppButton
              label="Clear GPS"
              size="sm"
              variant="ghost"
              onPress={() => {
                setCoordinates(undefined);
                setLocationNotice('');
              }}
            />
          ) : null}
        </View>
        {coordinates ? (
          <StatusBadge
            label={`GPS: ${formatCoordinates(coordinates)}`}
            variant="success"
            icon="navigate-outline"
          />
        ) : null}
        {locationNotice ? (
          <AppText variant="caption" color="secondary">
            {locationNotice}
          </AppText>
        ) : null}
      </AppCard>

      {similarDrafts.length > 0 ? (
        <InfoCallout
          variant="warning"
          icon="copy-outline"
          title="Similar Local Draft Detected (Private Check)"
          message={`Matches "${similarDrafts[0].draft.title}" (${similarDrafts[0].similarityScore}% similar, checked on this device only). You may still save this draft if it is a separate issue.`}
        />
      ) : null}

      <AppButton
        label="Save Draft Locally"
        leftIcon="save-outline"
        onPress={handleSaveDraft}
        fullWidth
      />

      {lastRefId ? (
        <InfoCallout
          variant="success"
          title="Draft Saved Locally"
          message={`Local Draft Reference ID: ${lastRefId} (saved under My Activity). Remember: this is NOT an official government ticket.`}
        />
      ) : null}

      <SectionHeader
        title="Official Submission Channels"
        subtitle="Submit your prepared complaint on an authorized channel"
      />
      <AppCard variant="outlined">
        <View style={styles.chipRow}>
          <AppButton
            label="Generate Complaint Letter / PDF"
            variant="secondary"
            size="sm"
            leftIcon="document-text-outline"
            onPress={() => router.push('/prepare?type=complaint')}
          />
          <AppButton
            label="TN CM Helpline Portal"
            variant="outline"
            size="sm"
            leftIcon="open-outline"
            onPress={() => openExternalUrl('https://cmhelpline.tnega.org/')}
          />
          <AppButton
            label="TN RD&PR Portal"
            variant="outline"
            size="sm"
            leftIcon="open-outline"
            onPress={() => openExternalUrl('https://www.tnrd.tn.gov.in/')}
          />
        </View>
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  photoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  photoTile: {
    width: 100,
    alignItems: 'center',
    gap: 4,
  },
  photoThumb: {
    width: 96,
    height: 76,
    borderWidth: 1,
  },
});
