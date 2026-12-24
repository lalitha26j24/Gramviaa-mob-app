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
import { SERVICE_GUIDES } from '@/data/services';
import { useApp } from '@/store/AppContext';

const CATEGORIES = ['All', 'Certificates', 'Panchayat', 'Panchayat Records'];

export function ServicesScreen() {
  const { location, t } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return SERVICE_GUIDES.filter((guide) => {
      const matchCategory = selectedCategory === 'All' || guide.category === selectedCategory;
      const matchQuery =
        !normalized ||
        guide.title.toLowerCase().includes(normalized) ||
        guide.summary.toLowerCase().includes(normalized) ||
        guide.documents.some((doc) => doc.toLowerCase().includes(normalized));
      return matchCategory && matchQuery;
    });
  }, [query, selectedCategory]);

  const header = (
    <AppHeader
      title={t.nav.services}
      subtitle={`Guidance for ${location.localBodyName}, ${location.districtName}`}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />

      <InfoCallout
        variant="guidance"
        title="Guest Access Enabled"
        message="Essential document checklists and portal links are available without creating an account. Full verified scheme & service datasets arrive in dedicated upcoming phases."
      />

      <AppInput
        label="Search Services"
        placeholder="e.g., Community, Income, Gram Sabha"
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={query ? 'close-circle' : undefined}
        rightIconAccessibilityLabel="Clear search"
        onRightIconPress={() => setQuery('')}
      />

      <View style={styles.chipRow}>
        {CATEGORIES.map((category) => (
          <AppButton
            key={category}
            label={category}
            size="sm"
            variant={selectedCategory === category ? 'primary' : 'outline'}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </View>

      <SectionHeader
        title="Essential Service Guides"
        subtitle={`${filtered.length} guide${filtered.length === 1 ? '' : 's'} shown`}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching service guides"
          description="Try a simpler keyword or reset the category filter."
          actionLabel="Clear Filters"
          onActionPress={() => {
            setQuery('');
            setSelectedCategory('All');
          }}
        />
      ) : (
        <View style={styles.list}>
          {filtered.map((guide) => (
            <AppCard key={guide.id} variant="elevated">
              <View style={styles.badgeRow}>
                <StatusBadge label={guide.category} variant="info" />
                <StatusBadge label="General Guidance" variant="guidance" />
              </View>
              <AppText variant="h3" color="brand">
                {guide.title}
              </AppText>
              <AppText variant="body" color="secondary">
                {guide.summary}
              </AppText>
              <View style={styles.docList}>
                <AppText variant="label" color="primary">
                  Commonly Requested Documents:
                </AppText>
                {guide.documents.map((doc) => (
                  <AppText key={doc} variant="caption" color="secondary">
                    • {doc}
                  </AppText>
                ))}
              </View>
              <AppText variant="caption" color="muted">
                Office: {guide.office}
              </AppText>
              <AppText variant="caption" color="muted">
                Official Portal: {guide.officialPortalLabel} ({guide.officialPortalUrl}) • Verified:{' '}
                {guide.lastVerifiedDate}
              </AppText>
            </AppCard>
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
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  docList: {
    gap: 3,
  },
});
