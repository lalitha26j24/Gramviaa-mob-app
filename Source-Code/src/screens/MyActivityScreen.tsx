import { useRouter } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  EmptyState,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { ISSUE_CATEGORIES } from '@/data/services';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme';
import { formatCoordinates } from '@/utils/issueReporting';

export function MyActivityScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { issueDrafts, deleteIssueDraft, accountMode, profile, location, t } = useApp();

  const header = (
    <AppHeader title="My Activity" subtitle="On-device drafts and current access mode" />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <AppCard variant="outlined">
        <View style={styles.badgeRow}>
          <StatusBadge
            label={
              accountMode === 'registered' && profile
                ? t.common.registeredLocal
                : t.common.guestMode
            }
            variant={accountMode === 'registered' ? 'official' : 'guidance'}
          />
          <StatusBadge label="On-Device Only" variant="neutral" icon="phone-portrait-outline" />
        </View>
        <AppText variant="bodyStrong" color="primary">
          {accountMode === 'registered' && profile ? profile.fullName : 'Browsing as Guest'}
        </AppText>
        <AppText variant="caption" color="secondary">
          Local Body: {location.localBodyName}, {location.districtName}, {location.stateName}
        </AppText>
      </AppCard>

      <InfoCallout
        variant="info"
        title="No Fake Tracking Statuses"
        message="Items below are local drafts prepared on this device with local reference IDs (GV-DRF-...). Gramvia never displays simulated government application or complaint tracking statuses."
      />

      <SectionHeader
        title={`Saved Issue Drafts (${issueDrafts.length})`}
        subtitle="Stored privately on this device"
      />

      {issueDrafts.length === 0 ? (
        <EmptyState
          title="No issue drafts saved yet"
          description="Prepare a local issue note with photos and GPS in Report Issues before visiting your Panchayat office or official portal."
          actionLabel="Prepare Issue Draft"
          onActionPress={() => router.push('/report')}
        />
      ) : (
        <View style={styles.list}>
          {issueDrafts.map((draft) => {
            const categoryLabel =
              ISSUE_CATEGORIES.find((c) => c.key === draft.category)?.label ?? draft.category;
            return (
              <AppCard key={draft.id} variant="elevated">
                <View style={styles.badgeRow}>
                  <StatusBadge label="Local Draft — Not Submitted" variant="warning" />
                  <StatusBadge label={categoryLabel} variant="info" />
                </View>
                {draft.referenceId ? (
                  <AppText variant="caption" color="brand">
                    Local Draft Ref: {draft.referenceId}
                  </AppText>
                ) : null}
                <AppText variant="h3" color="brand">
                  {draft.title}
                </AppText>
                <AppText variant="body" color="secondary">
                  {draft.description}
                </AppText>
                {draft.landmark ? (
                  <AppText variant="caption" color="secondary">
                    Landmark: {draft.landmark}
                  </AppText>
                ) : null}
                {draft.coordinates ? (
                  <AppText variant="caption" color="muted">
                    GPS: {formatCoordinates(draft.coordinates)}
                  </AppText>
                ) : null}
                {draft.photoUris && draft.photoUris.length > 0 ? (
                  <View style={styles.badgeRow}>
                    {draft.photoUris.map((uri, idx) => (
                      <Image
                        key={`${draft.id}-photo-${idx}`}
                        source={{ uri }}
                        style={[
                          styles.thumb,
                          { borderRadius: theme.radii.sm, borderColor: theme.colors.border },
                        ]}
                      />
                    ))}
                  </View>
                ) : null}
                <AppText variant="caption" color="muted">
                  {draft.locationLabel} • Saved: {draft.createdAt}
                </AppText>
                <AppButton
                  label="Delete Draft"
                  variant="ghost"
                  size="sm"
                  leftIcon="trash-outline"
                  onPress={() => deleteIssueDraft(draft.id)}
                />
              </AppCard>
            );
          })}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 12,
  },
  thumb: {
    width: 72,
    height: 56,
    borderWidth: 1,
  },
});
