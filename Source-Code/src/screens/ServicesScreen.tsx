import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppHeader,
  AppInput,
  EmptyState,
  InfoCallout,
  ScreenContainer,
  SectionHeader,
} from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { KnowledgeGuideCard } from '@/components/KnowledgeGuideCard';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { useApp } from '@/store/AppContext';
import { KnowledgeCategory } from '@/types/knowledge';
import {
  filterKnowledgeEntries,
  KNOWLEDGE_CATEGORY_LABELS,
  validateKnowledgeDatabase,
} from '@/utils/knowledgeValidation';

const CATEGORY_KEYS: (KnowledgeCategory | 'all')[] = [
  'all',
  'participation_rights',
  'certificates_taxes',
  'basic_services',
  'schemes_planning',
  'complaints',
];

export function ServicesScreen() {
  const { location, t, recordGuideVisit } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory | 'all'>('all');

  const validation = useMemo(() => validateKnowledgeDatabase(PANCHAYAT_KNOWLEDGE_BASE), []);
  const filtered = useMemo(
    () => filterKnowledgeEntries(PANCHAYAT_KNOWLEDGE_BASE, query, selectedCategory),
    [query, selectedCategory],
  );

  const header = (
    <AppHeader
      title={t.nav.services}
      subtitle={`${PANCHAYAT_KNOWLEDGE_BASE.length} Panchayat Guides • ${location.localBodyName}`}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant={validation.valid ? 'official' : 'warning'}
        title="Guest Access & Source Verification"
        message={`All ${validation.totalCount} Panchayat knowledge guides are available offline without registration. Fees and timelines marked "Confirm Locally" are never fabricated and should be verified on the official portal.`}
      />

      <AppInput
        label="Search Panchayat Guides"
        placeholder="e.g., Gram Sabha, MGNREGA, Property Tax, Water"
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={query ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear search"
        onRightIconPress={() => setQuery('')}
      />

      <View style={styles.chipRow}>
        {CATEGORY_KEYS.map((category) => (
          <AppButton
            key={category}
            label={KNOWLEDGE_CATEGORY_LABELS[category]}
            size="sm"
            variant={selectedCategory === category ? 'primary' : 'outline'}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </View>

      <SectionHeader
        title="Panchayat Knowledge Database"
        subtitle={`${filtered.length} of ${PANCHAYAT_KNOWLEDGE_BASE.length} guide${filtered.length === 1 ? '' : 's'} shown`}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching knowledge guides"
          description="Try a simpler keyword or reset the category filter."
          actionLabel="Clear Filters"
          onActionPress={() => {
            setQuery('');
            setSelectedCategory('all');
          }}
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((entry) => (
            <KnowledgeGuideCard
              key={entry.id}
              entry={entry}
              onExpand={(item) => recordGuideVisit(item.id, item.topicName)}
            />
          ))}
        </View>
      )}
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
