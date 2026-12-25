import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { GovernmentServiceCard } from '@/components/GovernmentServiceCard';
import { KnowledgeGuideCard } from '@/components/KnowledgeGuideCard';
import { SmartJourneyPanel } from '@/components/SmartJourneyPanel';
import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { useApp } from '@/store/AppContext';
import { KnowledgeCategory } from '@/types/knowledge';
import { ServiceCategory } from '@/types/servicesExplorer';
import {
  filterKnowledgeEntries,
  KNOWLEDGE_CATEGORY_LABELS,
  validateKnowledgeDatabase,
} from '@/utils/knowledgeValidation';
import {
  ALL_SERVICE_CATEGORIES,
  filterGovernmentServices,
  SERVICE_CATEGORY_LABELS,
  validateServicesCatalog,
} from '@/utils/servicesExplorer';

type ServicesMode = 'explorer' | 'journey' | 'interactive' | 'panchayat';

const SERVICE_CATEGORY_FILTERS: (ServiceCategory | 'all')[] = ['all', ...ALL_SERVICE_CATEGORIES];

const KNOWLEDGE_CATEGORY_KEYS: (KnowledgeCategory | 'all')[] = [
  'all',
  'participation_rights',
  'certificates_taxes',
  'basic_services',
  'schemes_planning',
  'complaints',
];

export function ServicesScreen() {
  const router = useRouter();
  const { location, t, recordGuideVisit, recordLastActivity } = useApp();
  const [mode, setMode] = useState<ServicesMode>('explorer');

  const [serviceQuery, setServiceQuery] = useState('');
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory | 'all'>('all');

  const [guideQuery, setGuideQuery] = useState('');
  const [guideCategory, setGuideCategory] = useState<KnowledgeCategory | 'all'>('all');

  const catalogValidation = useMemo(() => validateServicesCatalog(GOVERNMENT_SERVICES_CATALOG), []);
  const filteredServices = useMemo(
    () => filterGovernmentServices(GOVERNMENT_SERVICES_CATALOG, serviceQuery, serviceCategory),
    [serviceQuery, serviceCategory],
  );

  const knowledgeValidation = useMemo(
    () => validateKnowledgeDatabase(PANCHAYAT_KNOWLEDGE_BASE),
    [],
  );
  const filteredGuides = useMemo(
    () => filterKnowledgeEntries(PANCHAYAT_KNOWLEDGE_BASE, guideQuery, guideCategory),
    [guideQuery, guideCategory],
  );

  const header = (
    <AppHeader
      title={t.nav.services}
      subtitle={`${GOVERNMENT_SERVICES_CATALOG.length} Services • ${PANCHAYAT_KNOWLEDGE_BASE.length} Guides • ${location.localBodyName}`}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <View style={styles.chipRow}>
        <AppButton
          label="Explorer"
          leftIcon="grid-outline"
          size="sm"
          variant={mode === 'explorer' ? 'primary' : 'outline'}
          onPress={() => setMode('explorer')}
        />
        <AppButton
          label="Smart Journey"
          leftIcon="compass-outline"
          size="sm"
          variant={mode === 'journey' ? 'primary' : 'outline'}
          onPress={() => setMode('journey')}
        />
        <AppButton
          label="Interactive Guides"
          leftIcon="reader-outline"
          size="sm"
          variant={mode === 'interactive' ? 'primary' : 'outline'}
          onPress={() => setMode('interactive')}
        />
        <AppButton
          label="Panchayat Guides"
          leftIcon="book-outline"
          size="sm"
          variant={mode === 'panchayat' ? 'primary' : 'outline'}
          onPress={() => setMode('panchayat')}
        />
        <AppButton
          label="Readiness Finder"
          leftIcon="checkbox-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/readiness')}
        />
        <AppButton
          label="Prepare Letter"
          leftIcon="create-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/prepare')}
        />
        <AppButton
          label="Scheme Finder"
          leftIcon="ribbon-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/schemes')}
        />
        <AppButton
          label="Scan Docs"
          leftIcon="scan-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/scanner')}
        />
        <AppButton
          label="Office Finder"
          leftIcon="map-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/offices')}
        />
        <AppButton
          label="Village Dev"
          leftIcon="leaf-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/development')}
        />
        <AppButton
          label="Academy"
          leftIcon="school-outline"
          size="sm"
          variant="outline"
          onPress={() => router.push('/academy')}
        />
      </View>

      {mode === 'explorer' ? (
        <>
          <InfoCallout
            variant={catalogValidation.valid ? 'official' : 'warning'}
            title="Government Services Explorer"
            message={`Explore ${catalogValidation.totalCount} Tamil Nadu citizen services across all ${catalogValidation.categoriesCovered.length} categories — no registration needed. Unverified fees/timelines are clearly marked.`}
          />

          <AppInput
            label="Search Government Services"
            placeholder="e.g., Property Tax, Patta, EC, Water, Scholarship"
            value={serviceQuery}
            onChangeText={setServiceQuery}
            leftIcon="search-outline"
            rightIcon={serviceQuery ? 'close-circle' : undefined}
            rightIconAccessibilityLabel="Clear service search"
            onRightIconPress={() => setServiceQuery('')}
          />

          <View style={styles.chipRow}>
            {SERVICE_CATEGORY_FILTERS.map((cat) => (
              <AppButton
                key={cat}
                label={SERVICE_CATEGORY_LABELS[cat]}
                size="sm"
                variant={serviceCategory === cat ? 'secondary' : 'outline'}
                onPress={() => setServiceCategory(cat)}
              />
            ))}
          </View>

          <SectionHeader
            title="Service Directory"
            subtitle={`${filteredServices.length} of ${GOVERNMENT_SERVICES_CATALOG.length} service${filteredServices.length === 1 ? '' : 's'} shown`}
          />

          {filteredServices.length === 0 ? (
            <EmptyState
              title="No matching services"
              description="Try a simpler keyword or try Smart Journey to describe your problem in plain words."
              actionLabel="Open Smart Journey"
              onActionPress={() => {
                setServiceQuery('');
                setServiceCategory('all');
                setMode('journey');
              }}
            />
          ) : (
            <View style={styles.list}>
              {filteredServices.map((service) => (
                <GovernmentServiceCard
                  key={service.id}
                  service={service}
                  onExpand={(item) =>
                    recordLastActivity({
                      label: item.name,
                      subtitle: `Viewed in Services Explorer (${SERVICE_CATEGORY_LABELS[item.category]})`,
                      route: '/services',
                    })
                  }
                />
              ))}
            </View>
          )}
        </>
      ) : null}

      {mode === 'journey' ? (
        <SmartJourneyPanel
          onOpenServiceCategory={(_id, serviceName) => {
            setServiceCategory('all');
            setServiceQuery(serviceName);
            setMode('explorer');
          }}
        />
      ) : null}

      {mode === 'interactive' ? (
        <>
          <InfoCallout
            variant="official"
            icon="volume-high-outline"
            title="Interactive Step-by-Step Guides"
            message="Open any guide for real-life scenarios, sample applications, common rejection reasons, interactive walkthroughs, and read-aloud controls."
          />
          <SectionHeader
            title="Detailed Guides"
            subtitle={`${INTERACTIVE_GUIDES.length} real-world guides available offline`}
          />
          <View style={styles.list}>
            {INTERACTIVE_GUIDES.map((guide) => (
              <AppCard
                key={guide.id}
                variant="elevated"
                accessibilityLabel={`Open interactive guide: ${guide.title}`}
                onPress={() => {
                  recordGuideVisit(guide.id, guide.title);
                  router.push(`/guides/${guide.id}`);
                }}
              >
                <View style={styles.chipRow}>
                  <StatusBadge label={guide.category} variant="info" />
                  <StatusBadge label="Read Aloud" variant="guidance" icon="volume-high-outline" />
                </View>
                <AppText variant="h3" color="brand">
                  {guide.title}
                </AppText>
                <AppText variant="body" color="secondary">
                  {guide.inSimpleWords}
                </AppText>
                <AppText variant="caption" color="muted">
                  {guide.walkthroughSteps.length} walkthrough steps •{' '}
                  {guide.realLifeScenarios.length} scenario
                  {guide.realLifeScenarios.length === 1 ? '' : 's'}
                </AppText>
              </AppCard>
            ))}
          </View>
        </>
      ) : null}

      {mode === 'panchayat' ? (
        <>
          <InfoCallout
            variant={knowledgeValidation.valid ? 'official' : 'warning'}
            title="Guest Access & Source Verification"
            message={`All ${knowledgeValidation.totalCount} Panchayat knowledge guides are available offline without registration. Fees and timelines marked "Confirm Locally" are never fabricated and should be verified on the official portal.`}
          />

          <AppInput
            label="Search Panchayat Guides"
            placeholder="e.g., Gram Sabha, MGNREGA, Property Tax, Water"
            value={guideQuery}
            onChangeText={setGuideQuery}
            leftIcon="search-outline"
            rightIcon={guideQuery ? 'close-circle' : undefined}
            rightIconAccessibilityLabel="Clear search"
            onRightIconPress={() => setGuideQuery('')}
          />

          <View style={styles.chipRow}>
            {KNOWLEDGE_CATEGORY_KEYS.map((category) => (
              <AppButton
                key={category}
                label={KNOWLEDGE_CATEGORY_LABELS[category]}
                size="sm"
                variant={guideCategory === category ? 'primary' : 'outline'}
                onPress={() => setGuideCategory(category)}
              />
            ))}
          </View>

          <SectionHeader
            title="Panchayat Knowledge Database"
            subtitle={`${filteredGuides.length} of ${PANCHAYAT_KNOWLEDGE_BASE.length} guide${filteredGuides.length === 1 ? '' : 's'} shown`}
          />

          {filteredGuides.length === 0 ? (
            <EmptyState
              title="No matching knowledge guides"
              description="Try a simpler keyword or reset the category filter."
              actionLabel="Clear Filters"
              onActionPress={() => {
                setGuideQuery('');
                setGuideCategory('all');
              }}
            />
          ) : (
            <View style={styles.list}>
              {filteredGuides.map((entry) => (
                <KnowledgeGuideCard
                  key={entry.id}
                  entry={entry}
                  onExpand={(item) => recordGuideVisit(item.id, item.topicName)}
                />
              ))}
            </View>
          )}
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 12,
  },
});
