import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  EmptyState,
  GramviaLogo,
  InfoCallout,
  InfoCard,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import {
  AwarenessTipCard,
  ChecklistShortcutCard,
  ContinueWhereLeftOffCard,
  DashboardWelcomeCard,
  SmartRecommendationsCard,
  UniversalSearchBar,
} from '@/components/dashboard';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { APP_CONFIG } from '@/constants/appConfig';
import {
  FREQUENT_SERVICE_IDS,
  NEARBY_OFFICE_TYPES,
  VERIFIED_ANNOUNCEMENTS,
  VILLAGE_DEVELOPMENT_HIGHLIGHTS,
  WELFARE_SCHEME_PREVIEWS,
} from '@/data/dashboardData';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { useResponsive } from '@/hooks/useResponsive';
import { useApp } from '@/store/AppContext';
import { DashboardRoute, UniversalSearchResult } from '@/types/dashboard';
import { openExternalUrl } from '@/utils/links';

export function HomeScreen() {
  const router = useRouter();
  const { gridColumns } = useResponsive();
  const { location, t, issueDrafts, recentGuides, recordGuideVisit, recordLastActivity } = useApp();

  const frequentServices = useMemo(
    () =>
      FREQUENT_SERVICE_IDS.map((id) =>
        PANCHAYAT_KNOWLEDGE_BASE.find((entry) => entry.id === id),
      ).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    [],
  );

  const navigateWithTracking = (route: DashboardRoute, label: string, subtitle: string) => {
    recordLastActivity({ label, subtitle, route });
    router.push(route);
  };

  const handleSelectSearchResult = (result: UniversalSearchResult & { guideId?: string }) => {
    recordLastActivity({
      label: result.title,
      subtitle: `Opened from Smart Search (${result.typeLabel})`,
      route: result.route,
      guideId: result.guideId,
    });
    if (result.guideId) {
      router.push(`/guides/${result.guideId}`);
      return;
    }
    router.push(result.route);
  };

  const header = (
    <AppHeader
      title={APP_CONFIG.name}
      subtitle={`${location.localBodyName}, ${location.districtName}`}
      leading={<GramviaLogo size={38} />}
      rightIcon="person-circle-outline"
      rightAccessibilityLabel="Open Profile and Settings"
      onRightPress={() => router.push('/profile')}
    />
  );

  const shortcutCards = [
    {
      id: 'ask-ai',
      title: 'Ask Gramvia AI',
      description: 'Read honest offline FAQ answers for common Panchayat and citizen questions.',
      icon: 'chatbubbles-outline' as const,
      route: '/assistant' as const,
      subtitle: 'Offline FAQ Assistant',
    },
    {
      id: 'doc-readiness',
      title: 'Document Readiness',
      description: 'Check required & missing documents and get your preparation score.',
      icon: 'clipboard-outline' as const,
      route: '/readiness' as const,
      subtitle: 'Smart Document Readiness Finder',
    },
    {
      id: 'report-issue',
      title: 'Report Village Issue',
      description: `Prepare a local issue draft for ${location.localBodyName} (${issueDrafts.length} saved).`,
      icon: 'megaphone-outline' as const,
      route: '/report' as const,
      subtitle: 'Local issue draft preparation',
    },
    {
      id: 'prepare-letter',
      title: 'Prepare Application / Letter',
      description: 'Generate editable letters, printable summaries, and PDF exports.',
      icon: 'create-outline' as const,
      route: '/prepare' as const,
      subtitle: 'Application & complaint letter builder',
    },
    {
      id: 'voice-assist',
      title: 'Voice & Language (EN / தமிழ் / हिन्दी)',
      description: 'Speech-to-Text, Text-to-Speech, voice search, and read-aloud guides.',
      icon: 'mic-outline' as const,
      route: '/voice-assist' as const,
      subtitle: 'Multilingual voice hub',
    },
    {
      id: 'doc-scanner',
      title: 'Smart Document Scanner',
      description: 'Scan, classify, preview, and organize civic documents safely.',
      icon: 'scan-outline' as const,
      route: '/scanner' as const,
      subtitle: 'Document scanner & organizer',
    },
    {
      id: 'citizen-academy',
      title: 'Citizen Learning Academy',
      description:
        'Rights, Panchayat modules, quizzes, safety & UMANG/e-Sevai/DigiLocker tutorials.',
      icon: 'school-outline' as const,
      route: '/academy' as const,
      subtitle: 'Citizen Learning Academy',
    },
    {
      id: 'offline-family',
      title: 'Offline & Family Mode',
      description:
        'Offline guides, saved schemes, checklists, drafts, sync queue & family profiles.',
      icon: 'people-outline' as const,
      route: '/offline-family' as const,
      subtitle: 'Offline vault & family profiles',
    },
    {
      id: 'accessibility-perf',
      title: 'Accessibility & Performance',
      description: 'TalkBack hints, WCAG contrast check, large text, low-end mode & data saver.',
      icon: 'accessibility-outline' as const,
      route: '/accessibility' as const,
      subtitle: 'Accessibility & low-end optimization',
    },
  ];

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      {/* 1. Welcome Section */}
      <DashboardWelcomeCard
        onExploreServices={() =>
          navigateWithTracking('/services', 'Panchayat Guides', 'Explored all 15 guides')
        }
        onChangeLocation={() => router.push('/profile')}
      />

      {/* 2. Universal Search */}
      <UniversalSearchBar onSelectResult={handleSelectSearchResult} />

      {/* Personalized Continue Where You Left Off */}
      <ContinueWhereLeftOffCard onNavigate={(route) => router.push(route)} />

      {/* Smart Citizen Recommendations (Privacy-First, On-Device) */}
      <SmartRecommendationsCard onNavigate={(route) => router.push(route)} />

      {/* 3. Frequently Used Government Services */}
      <SectionHeader
        title="Frequently Used Services"
        subtitle="Quick access to core Panchayat and certificate guidance"
        actionLabel="See all (15)"
        onActionPress={() =>
          navigateWithTracking('/services', 'All Panchayat Guides', 'Browsing full database')
        }
      />
      <View style={[styles.grid, gridColumns > 1 ? styles.gridRow : undefined]}>
        {frequentServices.map((service) => (
          <View
            key={service.id}
            style={gridColumns > 1 ? styles.gridItemWide : styles.gridItemFull}
          >
            <InfoCard
              title={service.topicName}
              description={service.responsibleOffice}
              icon="documents-outline"
              onPress={() => {
                recordGuideVisit(service.id, service.topicName);
                router.push('/services');
              }}
            />
          </View>
        ))}
      </View>

      {/* 4. Ask Gramvia AI • 5. Document Readiness Shortcut • 7. Report Village Issue */}
      <SectionHeader
        title={t.home.quickAccess}
        subtitle="Offline guidance tools ready without registration"
      />
      <View style={[styles.grid, gridColumns > 1 ? styles.gridRow : undefined]}>
        {shortcutCards.map((item) => (
          <View key={item.id} style={gridColumns > 1 ? styles.gridItemWide : styles.gridItemFull}>
            <InfoCard
              title={item.title}
              description={item.description}
              icon={item.icon}
              onPress={() => navigateWithTracking(item.route, item.title, item.subtitle)}
            />
          </View>
        ))}
      </View>

      <InfoCallout
        variant="guidance"
        title="General Guidance"
        message={t.common.officialPortalNote}
      />

      {/* 6. Government Scheme Discovery */}
      <SectionHeader
        title="Government Scheme Discovery"
        subtitle="Verified official portals — always confirm eligibility directly"
        actionLabel="Explore Schemes"
        onActionPress={() =>
          navigateWithTracking('/schemes', 'Scheme Finder', 'Browsing Central & TN schemes')
        }
      />
      <View style={styles.list}>
        {WELFARE_SCHEME_PREVIEWS.map((scheme) => (
          <AppCard key={scheme.id} variant="elevated">
            <View style={styles.badgeRow}>
              <StatusBadge label="Official Portal" variant="official" />
              <StatusBadge label={`Verified: ${scheme.lastVerifiedDate}`} variant="info" />
            </View>
            <AppText variant="h3" color="brand">
              {scheme.title}
            </AppText>
            <AppText variant="caption" color="muted">
              {scheme.department}
            </AppText>
            <AppText variant="body" color="secondary">
              {scheme.summary}
            </AppText>
            <AppText variant="caption" color="secondary">
              {scheme.eligibilityNote}
            </AppText>
            <AppButton
              label={scheme.officialPortalLabel}
              variant="outline"
              size="sm"
              leftIcon="open-outline"
              onPress={() => openExternalUrl(scheme.officialPortalUrl)}
            />
          </AppCard>
        ))}
      </View>

      {/* 8. Nearby Government Offices */}
      <SectionHeader
        title="Nearby Government Offices"
        subtitle={`Key office types for ${location.localBodyName}, ${location.districtName}`}
        actionLabel="Find Offices"
        onActionPress={() =>
          navigateWithTracking(
            '/offices',
            'Government Office Finder',
            'Locating offices & directions',
          )
        }
      />
      <InfoCallout
        variant="official"
        icon="map-outline"
        title="Office Finder & Maps Directions Available"
        message="Open Government Office Finder for District Collectorates, BDO offices, Panchayat offices, and e-Sevai centres with Google Maps search and turn-by-turn directions."
      />
      <View style={styles.list}>
        {NEARBY_OFFICE_TYPES.map((office) => (
          <AppCard key={office.id} variant="outlined">
            <View style={styles.badgeRow}>
              <StatusBadge label={office.jurisdictionLevel} variant="guidance" icon={office.icon} />
            </View>
            <AppText variant="h3" color="brand">
              {office.name}
            </AppText>
            <AppText variant="body" color="secondary">
              {office.handles}
            </AppText>
            <AppText variant="caption" color="muted">
              {office.hoursNote} • Verified: {office.lastVerifiedDate}
            </AppText>
            <AppButton
              label={office.officialPortalLabel}
              variant="ghost"
              size="sm"
              leftIcon="open-outline"
              onPress={() => openExternalUrl(office.officialPortalUrl)}
            />
          </AppCard>
        ))}
      </View>

      {/* 9. Recent Guides */}
      <SectionHeader
        title="Recent Guides"
        subtitle="Quickly revisit Panchayat guides you opened recently"
      />
      {recentGuides.length === 0 ? (
        <EmptyState
          title="No recent guides yet"
          description="Open any Panchayat guide from Frequently Used Services or the Services tab to see it here."
          actionLabel="Browse Guides"
          onActionPress={() => router.push('/services')}
        />
      ) : (
        <View style={styles.list}>
          {recentGuides.map((guide) => (
            <AppCard
              key={guide.guideId}
              variant="outlined"
              onPress={() => {
                recordGuideVisit(guide.guideId, guide.title);
                router.push('/services');
              }}
            >
              <AppText variant="bodyStrong" color="brand">
                {guide.title}
              </AppText>
              <AppText variant="caption" color="muted">
                Last opened: {guide.visitedAt}
              </AppText>
            </AppCard>
          ))}
        </View>
      )}

      {/* 10. Saved Checklist (Document Readiness) */}
      <SectionHeader
        title="Saved Checklist"
        subtitle="Interactive on-device document readiness tracker"
      />
      <ChecklistShortcutCard onOpenServices={() => router.push('/readiness')} />

      {/* 11. Latest Verified Announcements */}
      <SectionHeader
        title="Latest Verified Announcements"
        subtitle="Source-referenced civic notices and reminders"
      />
      <View style={styles.list}>
        {VERIFIED_ANNOUNCEMENTS.map((ann) => (
          <AppCard key={ann.id} variant="elevated">
            <View style={styles.badgeRow}>
              <StatusBadge label={ann.category} variant="warning" />
              <StatusBadge
                label={ann.sourceType === 'official' ? 'Official Source' : 'General Guidance'}
                variant={ann.sourceType === 'official' ? 'official' : 'guidance'}
              />
            </View>
            <AppText variant="h3" color="brand">
              {ann.title}
            </AppText>
            <AppText variant="body" color="secondary">
              {ann.summary}
            </AppText>
            <AppText variant="caption" color="muted">
              Source: {ann.sourceName} • Verified: {ann.lastVerifiedDate}
            </AppText>
            <AppButton
              label="Open Source"
              variant="ghost"
              size="sm"
              leftIcon="open-outline"
              onPress={() => openExternalUrl(ann.sourceUrl)}
            />
          </AppCard>
        ))}
      </View>

      {/* 12. Village Development Highlights */}
      <SectionHeader
        title="Village Development Highlights"
        subtitle="Transparent public planning references — no unverified figures"
        actionLabel="Explore & Gram Sabha"
        onActionPress={() =>
          navigateWithTracking(
            '/development',
            'Village Development Explorer',
            'Public plans & Gram Sabha companion',
          )
        }
      />
      <View style={styles.list}>
        {VILLAGE_DEVELOPMENT_HIGHLIGHTS.map((item) => (
          <AppCard key={item.id} variant="outlined">
            <View style={styles.badgeRow}>
              <StatusBadge label={item.focusArea} variant="success" icon="leaf-outline" />
            </View>
            <AppText variant="h3" color="brand">
              {item.title}
            </AppText>
            <AppText variant="body" color="secondary">
              {item.summary}
            </AppText>
            <AppText variant="caption" color="muted">
              Reference: {item.portalLabel} • Verified: {item.lastVerifiedDate}
            </AppText>
            <AppButton
              label={item.portalLabel}
              variant="outline"
              size="sm"
              leftIcon="open-outline"
              onPress={() => openExternalUrl(item.portalUrl)}
            />
          </AppCard>
        ))}
      </View>

      {/* 13. Citizen Awareness Tip */}
      <SectionHeader
        title="Citizen Awareness Tip"
        subtitle="Practical civic habits to save time and protect your privacy"
      />
      <AwarenessTipCard />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 12,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItemFull: {
    width: '100%',
  },
  gridItemWide: {
    width: '48%',
  },
  list: {
    gap: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
