import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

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
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import {
  ADMIN_ROLE_LABELS,
  computeAdminAnalytics,
  containsSensitiveCitizenData,
  createAdminId,
  createLocalPreviewSession,
  createLocalTimestamp,
  createTodayIsoDate,
  hasAdminPermission,
  INITIAL_ADMIN_STORE,
  isValidHttpsUrl,
  loadAdminStore,
  loginToAdminBackend,
  saveAdminStore,
} from '@/services/adminService';
import { useApp } from '@/store/AppContext';
import {
  AdminFeedbackItem,
  AdminRole,
  AdminSession,
  AdminStoreState,
  AdminTabId,
  ComplaintTriageStatus,
  FeedbackStatus,
} from '@/types/admin';
import { getContentFreshness } from '@/utils/knowledgeValidation';

const ADMIN_TABS: { id: AdminTabId; label: string }[] = [
  { id: 'analytics', label: 'Analytics' },
  { id: 'guides', label: 'Guides' },
  { id: 'schemes', label: 'Schemes' },
  { id: 'announcements', label: 'Notices' },
  { id: 'complaints', label: 'Complaints' },
  { id: 'translations', label: 'Translations' },
  { id: 'verification', label: 'Verify' },
  { id: 'feedback', label: 'Feedback' },
];

const SELECTABLE_PREVIEW_ROLES: AdminRole[] = ['editor', 'verifier', 'admin'];

const TRIAGE_LABELS: Record<ComplaintTriageStatus, string> = {
  pending_review: 'Pending Review',
  needs_info: 'Needs Info',
  referred_to_portal: 'Referred to Portal',
};

const FEEDBACK_STATUS_LABELS: Record<FeedbackStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  resolved: 'Resolved',
};

export function AdminDashboardTool() {
  const { issueDrafts } = useApp();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTabId>('analytics');
  const [store, setStore] = useState<AdminStoreState>(INITIAL_ADMIN_STORE);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Login form state
  const [apiBaseUrl, setApiBaseUrl] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Guides draft form
  const [guideTopic, setGuideTopic] = useState('');
  const [guideOffice, setGuideOffice] = useState('');
  const [guideSourceUrl, setGuideSourceUrl] = useState('');
  const [guideNote, setGuideNote] = useState('');

  // Schemes draft form
  const [schemeName, setSchemeName] = useState('');
  const [schemeLevel, setSchemeLevel] = useState<'central' | 'tamil_nadu'>('tamil_nadu');
  const [schemeDept, setSchemeDept] = useState('');
  const [schemeUrl, setSchemeUrl] = useState('');

  // Announcements form
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeSummary, setNoticeSummary] = useState('');
  const [noticeSourceName, setNoticeSourceName] = useState('');
  const [noticeSourceUrl, setNoticeSourceUrl] = useState('');

  // Translations form
  const [trKey, setTrKey] = useState('');
  const [trEn, setTrEn] = useState('');
  const [trTa, setTrTa] = useState('');
  const [trHi, setTrHi] = useState('');

  // Feedback form
  const [fbCategory, setFbCategory] = useState<AdminFeedbackItem['category']>('accuracy');
  const [fbMessage, setFbMessage] = useState('');

  useEffect(() => {
    let mounted = true;
    loadAdminStore().then((loaded) => {
      if (mounted) {
        setStore(loaded);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const persistStore = (next: AdminStoreState, feedback: string) => {
    setStore(next);
    setStatusMessage(feedback);
    setErrorMessage('');
    void saveAdminStore(next);
  };

  const analytics = useMemo(() => computeAdminAnalytics(store, issueDrafts), [store, issueDrafts]);

  const handleBackendSignIn = async () => {
    setErrorMessage('');
    setStatusMessage('');
    setSigningIn(true);
    const result = await loginToAdminBackend({
      apiBaseUrl,
      email: adminEmail,
      passcode: adminPasscode,
    });
    setSigningIn(false);
    setAdminPasscode('');
    if (!result.ok || !result.session) {
      setErrorMessage(result.error || 'Unable to sign in.');
      return;
    }
    setSession(result.session);
    setStatusMessage(`Signed in as ${ADMIN_ROLE_LABELS[result.session.role]}.`);
  };

  const handleEnterLocalPreview = (role: AdminRole) => {
    const preview = createLocalPreviewSession(role);
    if (!preview) return;
    setSession(preview);
    setErrorMessage('');
    setStatusMessage(`Opened Local Review Workspace as ${ADMIN_ROLE_LABELS[role]}.`);
  };

  const handleAddGuideDraft = () => {
    if (!session || !hasAdminPermission(session.role, 'guides:write')) {
      setErrorMessage('Your role does not have permission to stage guide drafts.');
      return;
    }
    if (!guideTopic.trim() || !guideOffice.trim()) {
      setErrorMessage('Enter both guide topic name and responsible office.');
      return;
    }
    if (!isValidHttpsUrl(guideSourceUrl)) {
      setErrorMessage('Guide source URL must start with https://.');
      return;
    }
    if (containsSensitiveCitizenData(`${guideTopic} ${guideOffice} ${guideNote}`)) {
      setErrorMessage('Remove Aadhaar, OTP, or banking details before saving.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      guideDrafts: [
        {
          id: createAdminId('guide'),
          topicName: guideTopic.trim(),
          responsibleOffice: guideOffice.trim(),
          sourceUrl: guideSourceUrl.trim(),
          note: guideNote.trim(),
          status: 'pending_verification',
          updatedAt: createLocalTimestamp(),
        },
        ...store.guideDrafts,
      ],
    };
    persistStore(next, 'Guide draft staged for verification.');
    setGuideTopic('');
    setGuideOffice('');
    setGuideSourceUrl('');
    setGuideNote('');
  };

  const handleAddSchemeDraft = () => {
    if (!session || !hasAdminPermission(session.role, 'schemes:write')) {
      setErrorMessage('Your role does not have permission to stage scheme drafts.');
      return;
    }
    if (!schemeName.trim() || !schemeDept.trim()) {
      setErrorMessage('Enter both scheme name and department.');
      return;
    }
    if (!isValidHttpsUrl(schemeUrl)) {
      setErrorMessage('Official scheme URL must start with https://.');
      return;
    }
    if (containsSensitiveCitizenData(`${schemeName} ${schemeDept}`)) {
      setErrorMessage('Remove sensitive citizen data before saving.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      schemeDrafts: [
        {
          id: createAdminId('scheme'),
          name: schemeName.trim(),
          level: schemeLevel,
          department: schemeDept.trim(),
          officialUrl: schemeUrl.trim(),
          status: 'pending_verification',
          updatedAt: createLocalTimestamp(),
        },
        ...store.schemeDrafts,
      ],
    };
    persistStore(next, 'Scheme draft added to local review queue.');
    setSchemeName('');
    setSchemeDept('');
    setSchemeUrl('');
  };

  const handleAddAnnouncement = () => {
    if (!session || !hasAdminPermission(session.role, 'announcements:write')) {
      setErrorMessage('Your role does not have permission to create announcements.');
      return;
    }
    if (!noticeTitle.trim() || !noticeSummary.trim() || !noticeSourceName.trim()) {
      setErrorMessage('Fill in announcement title, summary, and official source name.');
      return;
    }
    if (!isValidHttpsUrl(noticeSourceUrl)) {
      setErrorMessage('Announcement official source URL must start with https://.');
      return;
    }
    if (containsSensitiveCitizenData(`${noticeTitle} ${noticeSummary}`)) {
      setErrorMessage('Do not include Aadhaar, OTP, or banking details in announcements.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      announcements: [
        {
          id: createAdminId('ann'),
          title: noticeTitle.trim(),
          summary: noticeSummary.trim(),
          category: 'Admin Notice',
          sourceName: noticeSourceName.trim(),
          sourceUrl: noticeSourceUrl.trim(),
          sourceType: 'official',
          published: false,
          lastVerifiedDate: createTodayIsoDate(),
          createdAt: createLocalTimestamp(),
        },
        ...store.announcements,
      ],
    };
    persistStore(next, 'Announcement saved as draft (not published to live server).');
    setNoticeTitle('');
    setNoticeSummary('');
    setNoticeSourceName('');
    setNoticeSourceUrl('');
  };

  const handleToggleAnnouncementPublished = (id: string) => {
    if (!session || !hasAdminPermission(session.role, 'announcements:write')) return;
    const next: AdminStoreState = {
      ...store,
      announcements: store.announcements.map((item) =>
        item.id === id ? { ...item, published: !item.published } : item,
      ),
    };
    persistStore(next, 'Announcement publish status updated locally.');
  };

  const handleTriageComplaint = (draftId: string, status: ComplaintTriageStatus) => {
    if (!session || !hasAdminPermission(session.role, 'complaints:triage')) {
      setErrorMessage('Only Administrators can triage issue drafts.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      complaintTriages: {
        ...store.complaintTriages,
        [draftId]: {
          draftId,
          status,
          internalNote: `Marked as ${TRIAGE_LABELS[status]} in local triage.`,
          updatedByRole: session.role,
          updatedAt: createLocalTimestamp(),
        },
      },
    };
    persistStore(next, `Complaint draft updated to ${TRIAGE_LABELS[status]}.`);
  };

  const handleSaveTranslation = () => {
    if (!session || !hasAdminPermission(session.role, 'translations:write')) {
      setErrorMessage('Your role does not have permission to edit translations.');
      return;
    }
    if (!trKey.trim() || !trEn.trim()) {
      setErrorMessage('Provide at least a translation key and English value.');
      return;
    }
    const normalizedKey = trKey.trim();
    const existingIndex = store.translations.findIndex((row) => row.key === normalizedKey);
    const updatedRow = {
      key: normalizedKey,
      en: trEn.trim(),
      ta: trTa.trim(),
      hi: trHi.trim(),
      updatedAt: createTodayIsoDate(),
    };
    const nextRows =
      existingIndex >= 0
        ? store.translations.map((row, idx) => (idx === existingIndex ? updatedRow : row))
        : [updatedRow, ...store.translations];

    persistStore(
      { ...store, translations: nextRows },
      `Saved translation override "${normalizedKey}".`,
    );
    setTrKey('');
    setTrEn('');
    setTrTa('');
    setTrHi('');
  };

  const handleToggleGuideVerification = (guideId: string) => {
    if (!session || !hasAdminPermission(session.role, 'verification:approve')) {
      setErrorMessage('Only Verifiers or Administrators can record verification sign-off.');
      return;
    }
    const current = store.verificationRecords[guideId]?.localApproved ?? false;
    const next: AdminStoreState = {
      ...store,
      verificationRecords: {
        ...store.verificationRecords,
        [guideId]: {
          guideId,
          localApproved: !current,
          reviewerNote: !current
            ? 'Reviewed locally against official HTTPS reference.'
            : 'Approval cleared.',
          reviewedByRole: session.role,
          reviewedAt: createLocalTimestamp(),
        },
      },
    };
    persistStore(
      next,
      !current ? 'Local verification sign-off recorded.' : 'Local verification sign-off cleared.',
    );
  };

  const handleAddFeedback = () => {
    if (fbMessage.trim().length < 5) {
      setErrorMessage('Enter at least 5 characters for citizen feedback.');
      return;
    }
    if (containsSensitiveCitizenData(fbMessage)) {
      setErrorMessage('Remove Aadhaar, OTP, or banking details from feedback.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      feedbackItems: [
        {
          id: createAdminId('fb'),
          category: fbCategory,
          message: fbMessage.trim(),
          status: 'new',
          createdAt: createLocalTimestamp(),
        },
        ...store.feedbackItems,
      ],
    };
    persistStore(next, 'Citizen feedback logged locally.');
    setFbMessage('');
  };

  const handleUpdateFeedbackStatus = (id: string, status: FeedbackStatus) => {
    if (!session || !hasAdminPermission(session.role, 'feedback:triage')) {
      setErrorMessage('Only Administrators can update feedback triage status.');
      return;
    }
    const next: AdminStoreState = {
      ...store,
      feedbackItems: store.feedbackItems.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    };
    persistStore(next, `Feedback marked ${FEEDBACK_STATUS_LABELS[status]}.`);
  };

  if (!session) {
    return (
      <View style={styles.container}>
        <InfoCallout
          variant="warning"
          icon="shield-checkmark-outline"
          title="Secure Admin Access Required"
          message="Production administration requires HTTPS JWT authentication against the Gramvia Express backend (server/routes/adminRoutes.ts). Passwords and secrets are never stored on this device."
        />

        {errorMessage ? (
          <InfoCallout
            variant="error"
            icon="alert-circle-outline"
            title="Sign-In Failed"
            message={errorMessage}
          />
        ) : null}

        <SectionHeader
          title="Backend Admin Sign-In"
          subtitle="Connect to a live HTTPS Gramvia admin server"
        />
        <AppCard variant="elevated">
          <AppInput
            label="Admin API Base URL"
            placeholder="https://admin.example.org"
            value={apiBaseUrl}
            onChangeText={setApiBaseUrl}
            autoCapitalize="none"
          />
          <AppInput
            label="Admin Email"
            placeholder="admin@organization.org"
            value={adminEmail}
            onChangeText={setAdminEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <AppInput
            label="Passcode"
            placeholder="Verified server-side only"
            value={adminPasscode}
            onChangeText={setAdminPasscode}
            secureTextEntry
            helperText="Passcode is cleared immediately after the request and never persisted."
          />
          <AppButton
            label={signingIn ? 'Signing In...' : 'Sign In via HTTPS'}
            variant="primary"
            leftIcon="lock-closed-outline"
            disabled={signingIn}
            onPress={() => void handleBackendSignIn()}
          />
        </AppCard>

        <SectionHeader
          title="Local Review Workspace"
          subtitle="Offline sandbox stored locally — never syncs to a live government server"
        />
        <AppCard variant="outlined">
          <AppText variant="body" color="secondary">
            Preview role-based access control offline before connecting a backend server. Changes
            stay on this device only.
          </AppText>
          <View style={styles.wrapRow}>
            {SELECTABLE_PREVIEW_ROLES.map((role) => (
              <AppButton
                key={role}
                label={`Preview as ${ADMIN_ROLE_LABELS[role]}`}
                size="sm"
                variant={role === 'admin' ? 'secondary' : 'outline'}
                onPress={() => handleEnterLocalPreview(role)}
              />
            ))}
          </View>
        </AppCard>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppCard variant="elevated">
        <View style={styles.wrapRow}>
          <StatusBadge
            label={ADMIN_ROLE_LABELS[session.role]}
            variant={session.role === 'admin' ? 'official' : 'info'}
            icon="shield-checkmark-outline"
          />
          <StatusBadge
            label={
              session.mode === 'backend_verified'
                ? 'Backend Authenticated'
                : 'Local Review — Not Synced'
            }
            variant={session.mode === 'backend_verified' ? 'success' : 'warning'}
          />
        </View>
        <AppText variant="caption" color="secondary">
          Signed in: {session.displayName}. Sensitive citizen data (Aadhaar, OTP, banking) is
          blocked by admin validators.
        </AppText>
        <AppButton
          label="Sign Out of Admin"
          size="sm"
          variant="outline"
          leftIcon="log-out-outline"
          onPress={() => {
            setSession(null);
            setStatusMessage('');
            setErrorMessage('');
          }}
        />
      </AppCard>

      {statusMessage ? (
        <AppText variant="caption" color="brand" accessibilityLiveRegion="polite">
          {statusMessage}
        </AppText>
      ) : null}

      {errorMessage ? (
        <InfoCallout
          variant="error"
          icon="alert-circle-outline"
          title="Action Blocked"
          message={errorMessage}
        />
      ) : null}

      <View style={styles.wrapRow}>
        {ADMIN_TABS.map((tab) => (
          <AppButton
            key={tab.id}
            label={tab.label}
            size="sm"
            variant={activeTab === tab.id ? 'primary' : 'outline'}
            onPress={() => {
              setActiveTab(tab.id);
              setErrorMessage('');
            }}
          />
        ))}
      </View>

      {activeTab === 'analytics' ? (
        <View style={styles.section}>
          <SectionHeader
            title="Non-PII Content & Triage Analytics"
            subtitle="Computed directly from local knowledge, schemes, drafts, and triage records"
          />
          <AppCard variant="elevated">
            <View style={styles.wrapRow}>
              <StatusBadge label={`Guides: ${analytics.totalGuides}`} variant="official" />
              <StatusBadge label={`Draft Guides: ${analytics.draftGuides}`} variant="guidance" />
              <StatusBadge
                label={`Expiring/Stale: ${analytics.staleOrExpiringGuides}`}
                variant={analytics.staleOrExpiringGuides > 0 ? 'warning' : 'success'}
              />
              <StatusBadge
                label={`Local Sign-Offs: ${analytics.locallyVerifiedGuides}`}
                variant="info"
              />
            </View>
            <View style={styles.wrapRow}>
              <StatusBadge label={`Schemes: ${analytics.totalSchemes}`} variant="official" />
              <StatusBadge label={`Draft Schemes: ${analytics.draftSchemes}`} variant="guidance" />
              <StatusBadge
                label={`Notices: ${analytics.publishedAnnouncements}/${analytics.totalAnnouncements} published`}
                variant="info"
              />
            </View>
            <View style={styles.wrapRow}>
              <StatusBadge
                label={`Issue Drafts: ${analytics.totalIssueDrafts}`}
                variant="neutral"
              />
              <StatusBadge label={`Triaged: ${analytics.triagedIssues}`} variant="success" />
              <StatusBadge
                label={`Translations: ${analytics.translationCompletionPercent}%`}
                variant={analytics.translationCompletionPercent >= 90 ? 'success' : 'warning'}
              />
              <StatusBadge
                label={`Open Feedback: ${analytics.unresolvedFeedback}/${analytics.totalFeedback}`}
                variant={analytics.unresolvedFeedback > 0 ? 'warning' : 'neutral'}
              />
            </View>
            <AppText variant="caption" color="muted">
              No personal citizen identifiers or tracking telemetry are sent externally.
            </AppText>
          </AppCard>
        </View>
      ) : null}

      {activeTab === 'guides' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`Guides Management (${PANCHAYAT_KNOWLEDGE_BASE.length} live + ${store.guideDrafts.length} drafts)`}
            subtitle="Stage new Panchayat guide drafts for verifier review"
          />
          {hasAdminPermission(session.role, 'guides:write') ? (
            <AppCard variant="elevated">
              <AppInput
                label="Guide Topic Name"
                placeholder="e.g., Streetlight Repair Escalation"
                value={guideTopic}
                onChangeText={setGuideTopic}
              />
              <AppInput
                label="Responsible Office"
                placeholder="e.g., Village Panchayat Office"
                value={guideOffice}
                onChangeText={setGuideOffice}
              />
              <AppInput
                label="Official Source URL (HTTPS)"
                placeholder="https://www.tnrd.tn.gov.in/"
                value={guideSourceUrl}
                onChangeText={setGuideSourceUrl}
                autoCapitalize="none"
              />
              <AppInput
                label="Reviewer Note (Optional)"
                placeholder="Outline changes to verify"
                value={guideNote}
                onChangeText={setGuideNote}
              />
              <AppButton
                label="Stage Guide Draft"
                leftIcon="add-circle-outline"
                onPress={handleAddGuideDraft}
              />
            </AppCard>
          ) : (
            <InfoCallout
              variant="info"
              title="Read-Only Role"
              message="Your current role cannot create or modify guide drafts."
            />
          )}

          {store.guideDrafts.length === 0 ? (
            <EmptyState
              icon="document-text-outline"
              title="No Guide Drafts Staged"
              description="Use the form above to stage a new guide draft with an official HTTPS reference."
            />
          ) : (
            store.guideDrafts.map((draft) => (
              <AppCard key={draft.id} variant="outlined">
                <AppText variant="bodyStrong">{draft.topicName}</AppText>
                <AppText variant="caption" color="secondary">
                  {draft.responsibleOffice} • {draft.sourceUrl}
                </AppText>
                <StatusBadge label="Pending Verification" variant="warning" />
              </AppCard>
            ))
          )}
        </View>
      ) : null}

      {activeTab === 'schemes' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`Schemes Management (${GOVERNMENT_SCHEMES.length} live + ${store.schemeDrafts.length} drafts)`}
            subtitle="Stage Central and Tamil Nadu scheme entries with HTTPS references"
          />
          {hasAdminPermission(session.role, 'schemes:write') ? (
            <AppCard variant="elevated">
              <View style={styles.wrapRow}>
                <AppButton
                  label="Tamil Nadu Scheme"
                  size="sm"
                  variant={schemeLevel === 'tamil_nadu' ? 'primary' : 'outline'}
                  onPress={() => setSchemeLevel('tamil_nadu')}
                />
                <AppButton
                  label="Central Scheme"
                  size="sm"
                  variant={schemeLevel === 'central' ? 'primary' : 'outline'}
                  onPress={() => setSchemeLevel('central')}
                />
              </View>
              <AppInput
                label="Scheme Name"
                placeholder="Enter official scheme title"
                value={schemeName}
                onChangeText={setSchemeName}
              />
              <AppInput
                label="Department"
                placeholder="e.g., TN Social Welfare Department"
                value={schemeDept}
                onChangeText={setSchemeDept}
              />
              <AppInput
                label="Official Portal URL (HTTPS)"
                placeholder="https://www.tn.gov.in/"
                value={schemeUrl}
                onChangeText={setSchemeUrl}
                autoCapitalize="none"
              />
              <AppButton
                label="Stage Scheme Draft"
                leftIcon="ribbon-outline"
                onPress={handleAddSchemeDraft}
              />
            </AppCard>
          ) : (
            <InfoCallout
              variant="info"
              title="Read-Only Role"
              message="Your current role cannot create or modify scheme drafts."
            />
          )}

          {store.schemeDrafts.map((item) => (
            <AppCard key={item.id} variant="outlined">
              <AppText variant="bodyStrong">{item.name}</AppText>
              <AppText variant="caption" color="secondary">
                {item.level === 'central' ? 'Central' : 'Tamil Nadu'} • {item.department}
              </AppText>
              <StatusBadge label="Pending Verification" variant="warning" />
            </AppCard>
          ))}
        </View>
      ) : null}

      {activeTab === 'announcements' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`Announcements (${store.announcements.length})`}
            subtitle="Every announcement requires an official HTTPS reference URL"
          />
          {hasAdminPermission(session.role, 'announcements:write') ? (
            <AppCard variant="elevated">
              <AppInput
                label="Announcement Title"
                placeholder="e.g., Gram Sabha Schedule Update"
                value={noticeTitle}
                onChangeText={setNoticeTitle}
              />
              <AppInput
                label="Summary"
                placeholder="Clear, plain-language citizen notice"
                value={noticeSummary}
                onChangeText={setNoticeSummary}
                multiline
              />
              <AppInput
                label="Official Source Name"
                placeholder="e.g., TN RD&PR Portal"
                value={noticeSourceName}
                onChangeText={setNoticeSourceName}
              />
              <AppInput
                label="Official Source URL (HTTPS)"
                placeholder="https://www.tnrd.tn.gov.in/"
                value={noticeSourceUrl}
                onChangeText={setNoticeSourceUrl}
                autoCapitalize="none"
              />
              <AppButton
                label="Add Announcement"
                leftIcon="megaphone-outline"
                onPress={handleAddAnnouncement}
              />
            </AppCard>
          ) : null}

          {store.announcements.map((item) => (
            <AppCard key={item.id} variant="outlined">
              <View style={styles.wrapRow}>
                <StatusBadge
                  label={item.published ? 'Published (Local)' : 'Draft'}
                  variant={item.published ? 'success' : 'warning'}
                />
                <StatusBadge label={item.sourceName} variant="official" />
              </View>
              <AppText variant="bodyStrong">{item.title}</AppText>
              <AppText variant="body" color="secondary">
                {item.summary}
              </AppText>
              <AppText variant="caption" color="muted">
                Verified: {item.lastVerifiedDate} • {item.sourceUrl}
              </AppText>
              {hasAdminPermission(session.role, 'announcements:write') ? (
                <AppButton
                  label={item.published ? 'Unpublish' : 'Publish Locally'}
                  size="sm"
                  variant="outline"
                  onPress={() => handleToggleAnnouncementPublished(item.id)}
                />
              ) : null}
            </AppCard>
          ))}
        </View>
      ) : null}

      {activeTab === 'complaints' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`Complaints Triage (${issueDrafts.length})`}
            subtitle="Local issue drafts prepared on this device — never claims official submission"
          />
          {issueDrafts.length === 0 ? (
            <EmptyState
              icon="chatbox-ellipses-outline"
              title="No Local Issue Drafts Yet"
              description="Citizens can prepare drafts from the Report tab. Saved drafts appear here for Administrator triage."
            />
          ) : (
            issueDrafts.map((draft) => {
              const triage = store.complaintTriages[draft.id];
              return (
                <AppCard key={draft.id} variant="outlined">
                  <View style={styles.wrapRow}>
                    <StatusBadge label={draft.referenceId || 'LOCAL-DRAFT'} variant="official" />
                    <StatusBadge
                      label={triage ? TRIAGE_LABELS[triage.status] : 'Untriaged'}
                      variant={
                        triage?.status === 'referred_to_portal'
                          ? 'success'
                          : triage?.status === 'needs_info'
                            ? 'warning'
                            : 'neutral'
                      }
                    />
                  </View>
                  <AppText variant="bodyStrong">{draft.title}</AppText>
                  <AppText variant="caption" color="secondary">
                    {draft.category} • {draft.locationLabel}
                  </AppText>
                  {hasAdminPermission(session.role, 'complaints:triage') ? (
                    <View style={styles.wrapRow}>
                      <AppButton
                        label="Needs Info"
                        size="sm"
                        variant="outline"
                        onPress={() => handleTriageComplaint(draft.id, 'needs_info')}
                      />
                      <AppButton
                        label="Refer to Portal"
                        size="sm"
                        variant="secondary"
                        onPress={() => handleTriageComplaint(draft.id, 'referred_to_portal')}
                      />
                    </View>
                  ) : null}
                </AppCard>
              );
            })
          )}
        </View>
      ) : null}

      {activeTab === 'translations' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`Multilingual Translations (${store.translations.length} keys)`}
            subtitle="Manage English, Tamil (தமிழ்), and Hindi (हिन्दी) overrides"
          />
          {hasAdminPermission(session.role, 'translations:write') ? (
            <AppCard variant="elevated">
              <AppInput
                label="Translation Key"
                placeholder="e.g., home.bannerTitle"
                value={trKey}
                onChangeText={setTrKey}
                autoCapitalize="none"
              />
              <AppInput label="English Text" value={trEn} onChangeText={setTrEn} />
              <AppInput label="Tamil Text (தமிழ்)" value={trTa} onChangeText={setTrTa} />
              <AppInput label="Hindi Text (हिन्दी)" value={trHi} onChangeText={setTrHi} />
              <AppButton
                label="Save Translation Override"
                leftIcon="language-outline"
                onPress={handleSaveTranslation}
              />
            </AppCard>
          ) : null}

          {store.translations.map((row) => (
            <AppCard key={row.key} variant="outlined">
              <AppText variant="bodyStrong">{row.key}</AppText>
              <AppText variant="caption" color="secondary">
                EN: {row.en}
              </AppText>
              <AppText variant="caption" color="secondary">
                TA: {row.ta || '(missing)'}
              </AppText>
              <AppText variant="caption" color="secondary">
                HI: {row.hi || '(missing)'}
              </AppText>
            </AppCard>
          ))}
        </View>
      ) : null}

      {activeTab === 'verification' ? (
        <View style={styles.section}>
          <SectionHeader
            title="Content Freshness Verification"
            subtitle="Review 90-day verification status for Panchayat guides"
          />
          {PANCHAYAT_KNOWLEDGE_BASE.slice(0, 6).map((guide) => {
            const freshness = getContentFreshness(guide);
            const record = store.verificationRecords[guide.id];
            return (
              <AppCard key={guide.id} variant="outlined">
                <View style={styles.wrapRow}>
                  <StatusBadge
                    label={freshness.badgeLabel}
                    variant={
                      freshness.isExpired
                        ? 'error'
                        : freshness.isExpiringSoon
                          ? 'warning'
                          : 'success'
                    }
                  />
                  {record?.localApproved ? (
                    <StatusBadge label="Locally Approved" variant="info" />
                  ) : null}
                </View>
                <AppText variant="bodyStrong">{guide.topicName}</AppText>
                <AppText variant="caption" color="secondary">
                  Last verified: {guide.lastVerifiedDate} • {guide.sourceVerification.verifiedBy}
                </AppText>
                {hasAdminPermission(session.role, 'verification:approve') ? (
                  <AppButton
                    label={record?.localApproved ? 'Clear Local Approval' : 'Mark Locally Verified'}
                    size="sm"
                    variant={record?.localApproved ? 'outline' : 'primary'}
                    onPress={() => handleToggleGuideVerification(guide.id)}
                  />
                ) : null}
              </AppCard>
            );
          })}
        </View>
      ) : null}

      {activeTab === 'feedback' ? (
        <View style={styles.section}>
          <SectionHeader
            title={`User Feedback Queue (${store.feedbackItems.length})`}
            subtitle="Track accuracy, translation, and usability feedback without storing PII"
          />
          <AppCard variant="elevated">
            <View style={styles.wrapRow}>
              {(['accuracy', 'translation', 'usability', 'feature'] as const).map((cat) => (
                <AppButton
                  key={cat}
                  label={cat}
                  size="sm"
                  variant={fbCategory === cat ? 'secondary' : 'outline'}
                  onPress={() => setFbCategory(cat)}
                />
              ))}
            </View>
            <AppInput
              label="Feedback Message"
              placeholder="Describe the correction or suggestion (no Aadhaar/OTP)"
              value={fbMessage}
              onChangeText={setFbMessage}
              multiline
            />
            <AppButton
              label="Log Feedback"
              leftIcon="chatbubble-ellipses-outline"
              onPress={handleAddFeedback}
            />
          </AppCard>

          {store.feedbackItems.map((item) => (
            <AppCard key={item.id} variant="outlined">
              <View style={styles.wrapRow}>
                <StatusBadge label={item.category} variant="info" />
                <StatusBadge
                  label={FEEDBACK_STATUS_LABELS[item.status]}
                  variant={item.status === 'resolved' ? 'success' : 'warning'}
                />
              </View>
              <AppText variant="body">{item.message}</AppText>
              {hasAdminPermission(session.role, 'feedback:triage') ? (
                <View style={styles.wrapRow}>
                  <AppButton
                    label="Mark Reviewed"
                    size="sm"
                    variant="outline"
                    onPress={() => handleUpdateFeedbackStatus(item.id, 'reviewed')}
                  />
                  <AppButton
                    label="Mark Resolved"
                    size="sm"
                    variant="secondary"
                    onPress={() => handleUpdateFeedbackStatus(item.id, 'resolved')}
                  />
                </View>
              ) : null}
            </AppCard>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  section: {
    gap: 12,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
