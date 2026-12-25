import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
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
import { ApplicationTrackerPanel } from '@/components/ApplicationTrackerPanel';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { ISSUE_CATEGORIES } from '@/data/services';
import { loadTrackedRecords, saveTrackedRecords } from '@/services/notificationService';
import { useApp } from '@/store/AppContext';
import { useTheme } from '@/theme';
import { SavedPreparedLetter } from '@/types/applicationPreparation';
import { TrackedRecord } from '@/types/tracking';
import { formatCoordinates } from '@/utils/issueReporting';
import { buildPersonalActivityHistory } from '@/utils/tracking';

type ActivityTab = 'tracking' | 'drafts' | 'history';

const LETTERS_STORAGE_KEY = 'gramvia_prepared_letters_v1';

export function MyActivityScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { issueDrafts, deleteIssueDraft, recentGuides, accountMode, profile, location, t } =
    useApp();

  const [tab, setTab] = useState<ActivityTab>('drafts');
  const [trackedRecords, setTrackedRecords] = useState<TrackedRecord[]>([]);
  const [preparedLetters, setPreparedLetters] = useState<SavedPreparedLetter[]>([]);

  useEffect(() => {
    let active = true;
    Promise.all([loadTrackedRecords(), AsyncStorage.getItem(LETTERS_STORAGE_KEY)])
      .then(([records, rawLetters]) => {
        if (!active) return;
        setTrackedRecords(records);
        if (rawLetters) {
          const parsed = JSON.parse(rawLetters) as SavedPreparedLetter[];
          if (Array.isArray(parsed)) {
            setPreparedLetters(parsed);
          }
        }
      })
      .catch(() => {
        // Ignore storage read errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const handleChangeRecords = (next: TrackedRecord[]) => {
    setTrackedRecords(next);
    void saveTrackedRecords(next);
  };

  const historyItems = useMemo(
    () =>
      buildPersonalActivityHistory({
        trackedRecords,
        issueDrafts,
        recentGuides,
        preparedLetters,
      }),
    [trackedRecords, issueDrafts, recentGuides, preparedLetters],
  );

  const header = <AppHeader title="My Activity" subtitle="Tracking, drafts, reminders & history" />;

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
        message="Items below are local drafts and personal records prepared on this device. Gramvia never displays simulated government application or complaint tracking statuses."
      />

      {/* Mode Tabs */}
      <View style={styles.badgeRow}>
        <AppButton
          label={`Issue Drafts (${issueDrafts.length})`}
          size="sm"
          variant={tab === 'drafts' ? 'primary' : 'outline'}
          onPress={() => setTab('drafts')}
        />
        <AppButton
          label={`Tracking (${trackedRecords.length})`}
          size="sm"
          variant={tab === 'tracking' ? 'primary' : 'outline'}
          onPress={() => setTab('tracking')}
        />
        <AppButton
          label={`History (${historyItems.length})`}
          size="sm"
          variant={tab === 'history' ? 'primary' : 'outline'}
          onPress={() => setTab('history')}
        />
      </View>

      {tab === 'tracking' ? (
        <ApplicationTrackerPanel records={trackedRecords} onChangeRecords={handleChangeRecords} />
      ) : null}

      {tab === 'drafts' ? (
        <>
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
        </>
      ) : null}

      {tab === 'history' ? (
        <>
          <SectionHeader
            title={`Personal Activity History (${historyItems.length})`}
            subtitle="Combined timeline of local records, drafts & guides"
          />
          {historyItems.length === 0 ? (
            <EmptyState
              title="No activity yet"
              description="Open a guide, save an issue draft, or log a personal tracking entry to build your history."
            />
          ) : (
            <View style={styles.list}>
              {historyItems.map((item) => (
                <AppCard key={item.id} variant="outlined">
                  <View style={styles.badgeRow}>
                    <StatusBadge
                      label={item.originLabel}
                      variant={
                        item.originLabel.includes('Verified Official') ? 'success' : 'guidance'
                      }
                    />
                    <AppText variant="caption" color="muted">
                      {item.date}
                    </AppText>
                  </View>
                  <AppText variant="bodyStrong" color="brand">
                    {item.title}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    {item.subtitle}
                  </AppText>
                </AppCard>
              ))}
            </View>
          )}
        </>
      ) : null}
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
