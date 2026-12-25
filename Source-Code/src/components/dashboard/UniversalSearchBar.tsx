import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppCard, AppInput, AppText, EmptyState, StatusBadge } from '@/components';
import { DashboardRoute, SearchResultType, UniversalSearchResult } from '@/types/dashboard';
import { runUniversalSearch } from '@/utils/universalSearch';

export interface UniversalSearchBarProps {
  onSelectResult: (result: UniversalSearchResult) => void;
  onQuickNavigate?: (route: DashboardRoute) => void;
}

const BADGE_VARIANTS: Record<SearchResultType, 'official' | 'info' | 'guidance' | 'warning'> = {
  guide: 'official',
  scheme: 'info',
  office: 'guidance',
  announcement: 'warning',
  faq: 'guidance',
};

export function UniversalSearchBar({ onSelectResult }: UniversalSearchBarProps) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => runUniversalSearch(query, 6), [query]);
  const hasQuery = query.trim().length > 0;

  return (
    <View style={styles.container}>
      <AppInput
        label="Universal Search"
        placeholder="Search services, schemes, offices, notices, or FAQs..."
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={hasQuery ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear universal search"
        onRightIconPress={() => setQuery('')}
        helperText="Searches offline across guides, schemes, offices, notices, and FAQs."
      />

      {hasQuery ? (
        results.length === 0 ? (
          <EmptyState
            title="No matching results"
            description={`No offline items matched "${query.trim()}". Try keywords like Gram Sabha, water, tax, MGNREGA, or e-Sevai.`}
            actionLabel="Clear Search"
            onActionPress={() => setQuery('')}
          />
        ) : (
          <View style={styles.results}>
            {results.map((item) => (
              <AppCard
                key={item.id}
                variant="outlined"
                accessibilityLabel={`${item.typeLabel}: ${item.title}`}
                onPress={() => onSelectResult(item)}
              >
                <View style={styles.resultTop}>
                  <StatusBadge label={item.typeLabel} variant={BADGE_VARIANTS[item.type]} />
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
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  results: {
    gap: 8,
  },
  resultTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
