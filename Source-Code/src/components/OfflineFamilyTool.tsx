import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { SUPPORTED_LANGUAGES } from '@/constants/appConfig';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import {
  attemptSyncWithBackend,
  createDefaultOfflineFamilyState,
  createSyncQueueItem,
  loadOfflineFamilyState,
  RELATIONSHIP_LABELS,
  saveOfflineFamilyState,
} from '@/services/offlineSyncService';
import { useApp } from '@/store/AppContext';
import { TEXT_SCALE_LABELS, TextScaleOption, TOUCH_TARGET_MIN, useTheme } from '@/theme';
import { SupportedLanguageCode } from '@/types';
import {
  FamilyMemberProfile,
  FamilyRelationship,
  OfflineFamilyPersistedState,
} from '@/types/offlineFamily';

type OfflineFamilyTab = 'profiles' | 'vault' | 'sync';

const RELATIONSHIP_OPTIONS: FamilyRelationship[] = [
  'mother',
  'father',
  'spouse',
  'elder',
  'child',
  'neighbor',
  'self',
];

const TEXT_SCALES: TextScaleOption[] = ['medium', 'large', 'extraLarge'];

export function OfflineFamilyTool() {
  const router = useRouter();
  const { theme, setTextScaleOption } = useTheme();
  const { setLanguage, setFamilyAssistance, checklistItems, toggleChecklistItem, issueDrafts } =
    useApp();

  const [tab, setTab] = useState<OfflineFamilyTab>('profiles');
  const [state, setState] = useState<OfflineFamilyPersistedState>(() =>
    createDefaultOfflineFamilyState(),
  );
  const [newName, setNewName] = useState('');
  const [newRel, setNewRel] = useState<FamilyRelationship>('mother');
  const [newLang, setNewLang] = useState<SupportedLanguageCode>('ta');
  const [newScale, setNewScale] = useState<TextScaleOption>('large');
  const [errorText, setErrorText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    let active = true;
    loadOfflineFamilyState()
      .then((loaded) => {
        if (active) setState(loaded);
      })
      .catch(() => {
        // Ignore storage read errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const persist = (next: OfflineFamilyPersistedState) => {
    setState(next);
    void saveOfflineFamilyState(next);
  };

  const activeMember = useMemo(
    () => state.members.find((m) => m.id === state.activeMemberId) ?? state.members[0],
    [state.members, state.activeMemberId],
  );

  const pendingSyncCount = useMemo(
    () => state.syncQueue.filter((item) => item.status !== 'synced').length,
    [state.syncQueue],
  );

  const handleSwitchMember = (member: FamilyMemberProfile) => {
    const nextState: OfflineFamilyPersistedState = {
      ...state,
      activeMemberId: member.id,
    };
    persist(nextState);
    setLanguage(member.preferredLanguage);
    setTextScaleOption(member.preferredTextScale);
    if (member.relationship !== 'self') {
      setFamilyAssistance({
        enabled: true,
        assistingLabel: `${member.name} (${RELATIONSHIP_LABELS[member.relationship]})`,
      });
    } else {
      setFamilyAssistance({ enabled: false, assistingLabel: '' });
    }
    setStatusMessage(`Switched active profile to ${member.name}.`);
  };

  const handleAddMember = () => {
    const trimmed = newName.trim();
    if (trimmed.length < 2) {
      setErrorText('Enter a name (at least 2 characters) for this family profile.');
      return;
    }

    setErrorText('');
    const member: FamilyMemberProfile = {
      id: `member-${Date.now()}`,
      name: trimmed,
      relationship: newRel,
      preferredLanguage: newLang,
      preferredTextScale: newScale,
      savedGuideIds: [],
      savedSchemeIds: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const nextQueue = [
      createSyncQueueItem('family_profile', `Added profile: ${trimmed}`, 'save'),
      ...state.syncQueue,
    ];

    persist({
      ...state,
      members: [...state.members, member],
      syncQueue: nextQueue,
    });
    setNewName('');
    setStatusMessage(`Added separate family profile for ${trimmed}.`);
  };

  const handleDeleteMember = (memberId: string) => {
    if (state.members.length <= 1) {
      setStatusMessage('At least one profile must remain active.');
      return;
    }
    const target = state.members.find((m) => m.id === memberId);
    const remaining = state.members.filter((m) => m.id !== memberId);
    const nextActiveId = state.activeMemberId === memberId ? remaining[0].id : state.activeMemberId;

    persist({
      ...state,
      activeMemberId: nextActiveId,
      members: remaining,
      syncQueue: target
        ? [
            createSyncQueueItem('family_profile', `Removed profile: ${target.name}`, 'delete'),
            ...state.syncQueue,
          ]
        : state.syncQueue,
    });
    setStatusMessage(`Removed family profile${target ? `: ${target.name}` : ''}.`);
  };

  const handleToggleSavedGuide = (guideId: string, guideTitle: string) => {
    const isSaved = activeMember.savedGuideIds.includes(guideId);
    const nextMembers = state.members.map((m) =>
      m.id === activeMember.id
        ? {
            ...m,
            savedGuideIds: isSaved
              ? m.savedGuideIds.filter((id) => id !== guideId)
              : [...m.savedGuideIds, guideId],
          }
        : m,
    );

    persist({
      ...state,
      members: nextMembers,
      syncQueue: [
        createSyncQueueItem(
          'guide',
          `${isSaved ? 'Removed' : 'Saved'} offline guide: ${guideTitle}`,
          isSaved ? 'delete' : 'save',
        ),
        ...state.syncQueue,
      ],
    });
  };

  const handleToggleSavedScheme = (schemeId: string, schemeName: string) => {
    const isSaved = activeMember.savedSchemeIds.includes(schemeId);
    const nextMembers = state.members.map((m) =>
      m.id === activeMember.id
        ? {
            ...m,
            savedSchemeIds: isSaved
              ? m.savedSchemeIds.filter((id) => id !== schemeId)
              : [...m.savedSchemeIds, schemeId],
          }
        : m,
    );

    persist({
      ...state,
      members: nextMembers,
      syncQueue: [
        createSyncQueueItem(
          'scheme',
          `${isSaved ? 'Removed' : 'Saved'} scheme: ${schemeName}`,
          isSaved ? 'delete' : 'save',
        ),
        ...state.syncQueue,
      ],
    });
  };

  const handleRunSync = async () => {
    setSyncing(true);
    try {
      const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL ?? '';
      const result = await attemptSyncWithBackend(state.syncQueue, { apiBaseUrl });
      persist({
        ...state,
        syncQueue: result.updatedQueue,
        syncMeta: result.meta,
      });
      setStatusMessage(result.meta.statusMessage);
    } finally {
      setSyncing(false);
    }
  };

  const handleClearSyncQueue = () => {
    persist({
      ...state,
      syncQueue: [],
      syncMeta: {
        ...state.syncMeta,
        statusMessage:
          'Local sync queue cleared. Saved offline records remain intact on this device.',
      },
    });
    setStatusMessage('Sync queue cleared.');
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="official"
        icon="cloud-offline-outline"
        title={`Active Profile: ${activeMember.name} (${RELATIONSHIP_LABELS[activeMember.relationship]})`}
        message={`Offline vault ready with ${activeMember.savedGuideIds.length} saved guide${activeMember.savedGuideIds.length === 1 ? '' : 's'}, ${activeMember.savedSchemeIds.length} saved scheme${activeMember.savedSchemeIds.length === 1 ? '' : 's'}, and ${issueDrafts.length} draft complaint${issueDrafts.length === 1 ? '' : 's'}.`}
      />

      {/* Mode Tabs */}
      <View style={styles.chipRow}>
        <AppButton
          label={`Family Profiles (${state.members.length})`}
          leftIcon="people-outline"
          size="sm"
          variant={tab === 'profiles' ? 'primary' : 'outline'}
          onPress={() => setTab('profiles')}
        />
        <AppButton
          label="Offline Vault"
          leftIcon="download-outline"
          size="sm"
          variant={tab === 'vault' ? 'primary' : 'outline'}
          onPress={() => setTab('vault')}
        />
        <AppButton
          label={`Sync (${pendingSyncCount})`}
          leftIcon="sync-outline"
          size="sm"
          variant={tab === 'sync' ? 'primary' : 'outline'}
          onPress={() => setTab('sync')}
        />
      </View>

      {statusMessage ? (
        <InfoCallout variant="info" title="Updated" message={statusMessage} />
      ) : null}

      {/* TAB 1: Separate Family Profiles */}
      {tab === 'profiles' ? (
        <>
          <SectionHeader
            title={`Family Profiles (${state.members.length})`}
            subtitle="Switch members to keep saved guides, schemes, language & text size separate"
          />
          <View style={styles.list}>
            {state.members.map((member) => {
              const isActive = member.id === activeMember.id;
              return (
                <AppCard key={member.id} variant={isActive ? 'elevated' : 'outlined'}>
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={RELATIONSHIP_LABELS[member.relationship]}
                      variant={isActive ? 'official' : 'guidance'}
                      icon="person-outline"
                    />
                    {isActive ? (
                      <StatusBadge label="Active" variant="success" icon="checkmark-circle" />
                    ) : null}
                  </View>

                  <AppText variant="h3" color="brand">
                    {member.name}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    Language: {member.preferredLanguage.toUpperCase()} • Text:{' '}
                    {TEXT_SCALE_LABELS[member.preferredTextScale]} • Guides:{' '}
                    {member.savedGuideIds.length} • Schemes: {member.savedSchemeIds.length}
                  </AppText>

                  <View style={styles.chipRow}>
                    {!isActive ? (
                      <AppButton
                        label={`Switch to ${member.name}`}
                        size="sm"
                        variant="primary"
                        onPress={() => handleSwitchMember(member)}
                      />
                    ) : null}
                    {state.members.length > 1 ? (
                      <AppButton
                        label={`Remove ${member.name}`}
                        size="sm"
                        variant="ghost"
                        leftIcon="trash-outline"
                        onPress={() => handleDeleteMember(member.id)}
                      />
                    ) : null}
                  </View>
                </AppCard>
              );
            })}
          </View>

          <SectionHeader
            title="Add Family Member Profile"
            subtitle="No Aadhaar, OTP, or bank information required"
          />
          <AppCard variant="elevated">
            <AppInput
              label="Member Name"
              placeholder="e.g., Amma, Appa, Grandmother"
              value={newName}
              onChangeText={(text) => {
                setNewName(text);
                if (errorText) setErrorText('');
              }}
              errorText={errorText || undefined}
              required
            />

            <AppText variant="label" color="primary">
              Relationship:
            </AppText>
            <View style={styles.chipRow}>
              {RELATIONSHIP_OPTIONS.map((rel) => (
                <AppButton
                  key={rel}
                  label={RELATIONSHIP_LABELS[rel]}
                  size="sm"
                  variant={newRel === rel ? 'secondary' : 'outline'}
                  onPress={() => setNewRel(rel)}
                />
              ))}
            </View>

            <AppText variant="label" color="primary">
              Preferred Language:
            </AppText>
            <View style={styles.chipRow}>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <AppButton
                  key={lang.code}
                  label={`${lang.nativeLabel}`}
                  size="sm"
                  variant={newLang === lang.code ? 'primary' : 'outline'}
                  onPress={() => setNewLang(lang.code)}
                />
              ))}
            </View>

            <AppText variant="label" color="primary">
              Preferred Text Size:
            </AppText>
            <View style={styles.chipRow}>
              {TEXT_SCALES.map((scale) => (
                <AppButton
                  key={scale}
                  label={TEXT_SCALE_LABELS[scale]}
                  size="sm"
                  variant={newScale === scale ? 'secondary' : 'outline'}
                  onPress={() => setNewScale(scale)}
                />
              ))}
            </View>

            <AppButton
              label="Add Family Profile"
              leftIcon="person-add-outline"
              onPress={handleAddMember}
              fullWidth
            />
          </AppCard>
        </>
      ) : null}

      {/* TAB 2: Offline Vault (Guides, Schemes, Checklist, Draft Complaints) */}
      {tab === 'vault' ? (
        <>
          <SectionHeader
            title={`Offline Guides (${activeMember.savedGuideIds.length})`}
            subtitle={`Saved for ${activeMember.name} — readable without internet`}
          />
          <View style={styles.list}>
            {INTERACTIVE_GUIDES.map((guide) => {
              const saved = activeMember.savedGuideIds.includes(guide.id);
              return (
                <AppCard key={guide.id} variant={saved ? 'elevated' : 'outlined'}>
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={saved ? 'Saved Offline' : 'Available to Save'}
                      variant={saved ? 'success' : 'neutral'}
                      icon={saved ? 'cloud-done-outline' : 'cloud-download-outline'}
                    />
                  </View>
                  <AppText variant="bodyStrong" color="brand">
                    {guide.title}
                  </AppText>
                  <View style={styles.chipRow}>
                    <AppButton
                      label={saved ? 'Remove Offline Copy' : 'Save Guide Offline'}
                      size="sm"
                      variant={saved ? 'outline' : 'primary'}
                      onPress={() => handleToggleSavedGuide(guide.id, guide.title)}
                    />
                    <AppButton
                      label="Read Guide"
                      size="sm"
                      variant="ghost"
                      onPress={() => router.push(`/guides/${guide.id}`)}
                    />
                  </View>
                </AppCard>
              );
            })}
          </View>

          <SectionHeader
            title={`Saved Schemes (${activeMember.savedSchemeIds.length})`}
            subtitle="Bookmark Central & Tamil Nadu welfare schemes locally"
          />
          <View style={styles.list}>
            {GOVERNMENT_SCHEMES.slice(0, 6).map((scheme) => {
              const saved = activeMember.savedSchemeIds.includes(scheme.id);
              return (
                <AppCard key={scheme.id} variant={saved ? 'elevated' : 'outlined'}>
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={scheme.level === 'central' ? 'Central Govt.' : 'Tamil Nadu'}
                      variant={scheme.level === 'central' ? 'info' : 'official'}
                    />
                    {saved ? <StatusBadge label="Bookmarked" variant="success" /> : null}
                  </View>
                  <AppText variant="bodyStrong" color="brand">
                    {scheme.name}
                  </AppText>
                  <AppButton
                    label={saved ? 'Remove Scheme' : 'Save Scheme'}
                    size="sm"
                    variant={saved ? 'outline' : 'secondary'}
                    onPress={() => handleToggleSavedScheme(scheme.id, scheme.name)}
                  />
                </AppCard>
              );
            })}
          </View>

          <SectionHeader
            title="Offline Document Checklist"
            subtitle="Stored directly on this device"
          />
          <AppCard variant="elevated">
            {checklistItems.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => toggleChecklistItem(item.id)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: item.checked }}
                accessibilityLabel={item.label}
                style={[
                  styles.checkRow,
                  {
                    backgroundColor: item.checked ? theme.colors.successSoft : theme.colors.surface,
                    borderColor: item.checked ? theme.colors.success : theme.colors.border,
                    borderWidth: theme.borderWidth,
                    borderRadius: theme.radii.md,
                  },
                ]}
              >
                <Ionicons
                  name={item.checked ? 'checkbox' : 'square-outline'}
                  size={20}
                  color={item.checked ? theme.colors.success : theme.colors.textSecondary}
                />
                <AppText
                  variant="body"
                  color={item.checked ? 'success' : 'primary'}
                  style={{ flex: 1 }}
                >
                  {item.label}
                </AppText>
              </Pressable>
            ))}
          </AppCard>

          <SectionHeader
            title={`Draft Complaints (${issueDrafts.length})`}
            subtitle="Offline local drafts — not officially submitted"
            actionLabel="New Draft"
            onActionPress={() => router.push('/report')}
          />
          {issueDrafts.length === 0 ? (
            <EmptyState
              title="No offline draft complaints"
              description="Prepare a complaint draft with photos and GPS in Report Issues to access it offline here."
              actionLabel="Open Report Issues"
              onActionPress={() => router.push('/report')}
            />
          ) : (
            <View style={styles.list}>
              {issueDrafts.map((draft) => (
                <AppCard key={draft.id} variant="outlined">
                  <StatusBadge label="Local Draft — Not Submitted" variant="warning" />
                  <AppText variant="bodyStrong" color="brand">
                    {draft.title}
                  </AppText>
                  <AppText variant="caption" color="secondary">
                    {draft.referenceId ? `Ref: ${draft.referenceId} • ` : ''}
                    {draft.createdAt}
                  </AppText>
                </AppCard>
              ))}
            </View>
          )}
        </>
      ) : null}

      {/* TAB 3: Honest Synchronization */}
      {tab === 'sync' ? (
        <>
          <SectionHeader
            title="Synchronization Status"
            subtitle="Honest local-first queue — never fakes cloud sync"
          />
          <AppCard variant="elevated">
            <View style={styles.chipRow}>
              <StatusBadge
                label={
                  state.syncMeta.mode === 'backend_connected'
                    ? 'Server Synced'
                    : 'Offline / Local-Only Mode'
                }
                variant={state.syncMeta.mode === 'backend_connected' ? 'success' : 'warning'}
                icon={
                  state.syncMeta.mode === 'backend_connected'
                    ? 'cloud-done-outline'
                    : 'cloud-offline-outline'
                }
              />
              <StatusBadge label={`${pendingSyncCount} Pending`} variant="info" />
            </View>
            <AppText variant="body" color="secondary">
              {state.syncMeta.statusMessage}
            </AppText>
            <AppText variant="caption" color="muted">
              Last check: {state.syncMeta.lastAttemptAt ?? 'Never'} • Last server sync:{' '}
              {state.syncMeta.lastSyncedAt ?? 'Not synced yet'}
            </AppText>
            <View style={styles.chipRow}>
              <AppButton
                label={syncing ? 'Checking Sync...' : 'Sync Now'}
                leftIcon="sync-outline"
                size="sm"
                loading={syncing}
                onPress={() => {
                  void handleRunSync();
                }}
              />
              {state.syncQueue.length > 0 ? (
                <AppButton
                  label="Clear Queue"
                  leftIcon="trash-outline"
                  size="sm"
                  variant="ghost"
                  onPress={handleClearSyncQueue}
                />
              ) : null}
            </View>
          </AppCard>

          <SectionHeader
            title={`Local Sync Queue (${state.syncQueue.length})`}
            subtitle="Changes queued safely until a backend server is live"
          />
          {state.syncQueue.length === 0 ? (
            <EmptyState
              title="No queued changes"
              description="Save an offline guide, scheme, or family profile to see local sync queue tracking here."
            />
          ) : (
            <View style={styles.list}>
              {state.syncQueue.map((item) => (
                <AppCard key={item.id} variant="outlined">
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={
                        item.status === 'synced'
                          ? 'Synced'
                          : item.status === 'failed_offline'
                            ? 'Retry When Online'
                            : 'Queued Locally'
                      }
                      variant={
                        item.status === 'synced'
                          ? 'success'
                          : item.status === 'failed_offline'
                            ? 'error'
                            : 'warning'
                      }
                    />
                    <AppText variant="caption" color="muted">
                      {item.createdAt}
                    </AppText>
                  </View>
                  <AppText variant="body" color="primary">
                    {item.label}
                  </AppText>
                </AppCard>
              ))}
            </View>
          )}
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 10,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    minHeight: TOUCH_TARGET_MIN,
  },
});
