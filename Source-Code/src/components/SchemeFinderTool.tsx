import { useMemo, useState } from 'react';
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
import { GOVERNMENT_SCHEMES, SCHEME_SUGGESTION_DISCLAIMER } from '@/data/schemes';
import {
  CitizenProfileTag,
  GovernmentScheme,
  SchemeCategory,
  SchemeGovernmentLevel,
} from '@/types/schemes';
import { openExternalUrl } from '@/utils/links';
import {
  CITIZEN_TAG_OPTIONS,
  filterSchemes,
  SCHEME_CATEGORY_LABELS,
  SCHEME_LEVEL_LABELS,
  suggestSchemesForProfile,
  validateSchemeCatalog,
} from '@/utils/schemeFinder';

const LEVEL_FILTERS: (SchemeGovernmentLevel | 'all')[] = ['all', 'tamil_nadu', 'central'];

const CATEGORY_FILTERS: (SchemeCategory | 'all')[] = [
  'all',
  'agriculture',
  'employment',
  'education',
  'housing',
  'health',
  'women_family',
  'social_security',
];

function SchemeDetailCard({
  scheme,
  suggestionReason,
}: {
  scheme: GovernmentScheme;
  suggestionReason?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <AppCard variant="elevated">
      <View style={styles.chipRow}>
        <StatusBadge
          label={scheme.level === 'central' ? 'Central Govt.' : 'Tamil Nadu'}
          variant={scheme.level === 'central' ? 'info' : 'official'}
        />
        <StatusBadge label={SCHEME_CATEGORY_LABELS[scheme.category]} variant="guidance" />
      </View>

      <AppText variant="h3" color="brand" accessibilityRole="header">
        {scheme.name}
      </AppText>
      <AppText variant="caption" color="muted">
        {scheme.department} • Verified: {scheme.lastVerifiedDate}
      </AppText>
      <AppText variant="body" color="secondary">
        {scheme.summary}
      </AppText>

      {suggestionReason ? (
        <InfoCallout variant="success" title="Eligibility Suggestion" message={suggestionReason} />
      ) : null}

      <AppButton
        label={expanded ? 'Hide Scheme Details' : 'View Benefits & Documents'}
        variant={expanded ? 'outline' : 'secondary'}
        size="sm"
        rightIcon={expanded ? 'chevron-up' : 'chevron-down'}
        onPress={() => setExpanded((prev) => !prev)}
      />

      {expanded ? (
        <View style={styles.details}>
          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Benefits
            </AppText>
            {scheme.benefits.map((benefit) => (
              <AppText key={benefit} variant="body" color="secondary">
                • {benefit}
              </AppText>
            ))}
            <AppText variant="caption" color="muted">
              {scheme.benefitsNote}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Eligibility Overview (Confirm Officially)
            </AppText>
            {scheme.eligibilityCriteria.map((rule) => (
              <AppText key={rule} variant="body" color="secondary">
                • {rule}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Required Documents
            </AppText>
            {scheme.requiredDocuments.map((doc) => (
              <AppText key={doc} variant="body" color="secondary">
                ☐ {doc}
              </AppText>
            ))}
          </View>

          <AppText variant="caption" color="muted">
            Where to Apply: {scheme.applicationChannel}
          </AppText>

          <AppButton
            label={scheme.officialApplicationLabel}
            variant="primary"
            size="sm"
            leftIcon="open-outline"
            onPress={() => openExternalUrl(scheme.officialApplicationUrl)}
          />
        </View>
      ) : null}
    </AppCard>
  );
}

export function SchemeFinderTool() {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<SchemeGovernmentLevel | 'all'>('all');
  const [category, setCategory] = useState<SchemeCategory | 'all'>('all');
  const [selectedTags, setSelectedTags] = useState<CitizenProfileTag[]>([]);

  const catalogInfo = useMemo(() => validateSchemeCatalog(GOVERNMENT_SCHEMES), []);

  const filteredSchemes = useMemo(
    () => filterSchemes(GOVERNMENT_SCHEMES, query, level, category),
    [query, level, category],
  );

  const suggestions = useMemo(
    () => suggestSchemesForProfile(GOVERNMENT_SCHEMES, selectedTags),
    [selectedTags],
  );

  const toggleTag = (tag: CitizenProfileTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant={catalogInfo.valid ? 'official' : 'warning'}
        icon="ribbon-outline"
        title="Central & Tamil Nadu Schemes"
        message={`Browse ${catalogInfo.tamilNaduCount} Tamil Nadu and ${catalogInfo.centralCount} Central Government schemes. ${SCHEME_SUGGESTION_DISCLAIMER}`}
      />

      {/* Eligibility Suggestions Matcher */}
      <SectionHeader
        title="1. Eligibility Suggestions"
        subtitle="Select what describes you to see relevant schemes (guidance only)"
        actionLabel={selectedTags.length > 0 ? 'Clear Tags' : undefined}
        onActionPress={selectedTags.length > 0 ? () => setSelectedTags([]) : undefined}
      />
      <AppCard variant="filled">
        <View style={styles.chipRow}>
          {CITIZEN_TAG_OPTIONS.map((option) => (
            <AppButton
              key={option.tag}
              label={option.label}
              size="sm"
              variant={selectedTags.includes(option.tag) ? 'secondary' : 'outline'}
              onPress={() => toggleTag(option.tag)}
            />
          ))}
        </View>
        <AppText variant="caption" color="muted">
          {selectedTags.length === 0
            ? 'Tap one or more tags above for personalized scheme suggestions.'
            : `${suggestions.length} scheme suggestion${suggestions.length === 1 ? '' : 's'} matched your selected tags.`}
        </AppText>
      </AppCard>

      {suggestions.length > 0 ? (
        <View style={styles.list}>
          <SectionHeader
            title={`Suggested For You (${suggestions.length})`}
            subtitle="Always confirm official rules and deadlines on government portals"
          />
          {suggestions.slice(0, 4).map((match) => (
            <SchemeDetailCard
              key={`sug-${match.scheme.id}`}
              scheme={match.scheme}
              suggestionReason={match.suggestionReason}
            />
          ))}
        </View>
      ) : null}

      {/* Full Searchable Scheme Directory */}
      <SectionHeader
        title="2. Explore All Schemes"
        subtitle="Filter by government level, category, or keyword"
      />
      <AppInput
        label="Search Schemes"
        placeholder="e.g., PM-KISAN, CMCHIS, Pension, Scholarship"
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={query ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear scheme search"
        onRightIconPress={() => setQuery('')}
      />

      <View style={styles.chipRow}>
        {LEVEL_FILTERS.map((lvl) => (
          <AppButton
            key={lvl}
            label={SCHEME_LEVEL_LABELS[lvl]}
            size="sm"
            variant={level === lvl ? 'primary' : 'outline'}
            onPress={() => setLevel(lvl)}
          />
        ))}
      </View>

      <View style={styles.chipRow}>
        {CATEGORY_FILTERS.map((cat) => (
          <AppButton
            key={cat}
            label={SCHEME_CATEGORY_LABELS[cat]}
            size="sm"
            variant={category === cat ? 'secondary' : 'outline'}
            onPress={() => setCategory(cat)}
          />
        ))}
      </View>

      <SectionHeader
        title={`Scheme Directory (${filteredSchemes.length})`}
        subtitle={`Showing ${filteredSchemes.length} of ${GOVERNMENT_SCHEMES.length} schemes`}
      />

      {filteredSchemes.length === 0 ? (
        <EmptyState
          title="No matching schemes"
          description="Try clearing the search text or switching back to All Schemes."
          actionLabel="Clear Filters"
          onActionPress={() => {
            setQuery('');
            setLevel('all');
            setCategory('all');
          }}
        />
      ) : (
        <View style={styles.list}>
          {filteredSchemes.map((scheme) => (
            <SchemeDetailCard key={scheme.id} scheme={scheme} />
          ))}
        </View>
      )}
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
    gap: 12,
  },
  details: {
    gap: 12,
    paddingTop: 6,
  },
  block: {
    gap: 4,
  },
});
