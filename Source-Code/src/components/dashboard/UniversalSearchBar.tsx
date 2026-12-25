import { useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  StatusBadge,
} from '@/components';
import { useApp } from '@/store/AppContext';
import { DashboardRoute, UniversalSearchResult } from '@/types/dashboard';
import { SearchMatchReason, SmartSearchEntityType, SmartSearchResult } from '@/types/smartSearch';
import {
  getSearchSuggestions,
  runSmartSearch,
  SMART_SEARCH_TYPE_LABELS,
} from '@/utils/smartSearchEngine';
import { isWebVoiceSearchSupported, startWebVoiceSearch } from '@/utils/voiceSearch';

export interface UniversalSearchBarProps {
  onSelectResult: (result: UniversalSearchResult & { guideId?: string }) => void;
  onQuickNavigate?: (route: DashboardRoute) => void;
}

const FILTER_TYPES: (SmartSearchEntityType | 'all')[] = [
  'all',
  'service',
  'scheme',
  'document',
  'office',
  'guide',
  'faq',
];

const BADGE_VARIANTS: Record<SmartSearchEntityType, 'official' | 'info' | 'guidance' | 'warning'> =
  {
    service: 'official',
    scheme: 'info',
    document: 'warning',
    office: 'guidance',
    guide: 'official',
    faq: 'guidance',
  };

const MATCH_REASON_LABELS: Record<SearchMatchReason, string> = {
  exact: 'Exact Match',
  synonym: 'Synonym Match',
  typo: 'Similar Spelling',
  tamil: 'Regional Match',
};

const VOICE_PHRASES = [
  { label: '“house ownership”', query: 'house ownership' },
  { label: '“வீட்டு வரி”', query: 'வீட்டு வரி' },
  { label: '“ग्राम सभा”', query: 'ग्राम सभा' },
  { label: '“drinking water”', query: 'drinking water' },
  { label: '“குடிநீர்”', query: 'குடிநீர்' },
  { label: '“मनरेगा”', query: 'मनरेगा' },
];

function toDashboardResult(item: SmartSearchResult): UniversalSearchResult & { guideId?: string } {
  const mappedType =
    item.entityType === 'service' || item.entityType === 'document' ? 'guide' : item.entityType;
  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    type: mappedType,
    typeLabel: item.typeLabel,
    route: item.route,
    guideId: item.guideId,
  };
}

export function UniversalSearchBar({ onSelectResult }: UniversalSearchBarProps) {
  const { language } = useApp();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<SmartSearchEntityType | 'all'>('all');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const hasQuery = query.trim().length > 0;
  const results = useMemo(
    () => runSmartSearch(query, { filterType, limit: 8 }),
    [query, filterType],
  );
  const suggestions = useMemo(
    () => getSearchSuggestions(query, language).slice(0, 6),
    [query, language],
  );

  const handleVoicePress = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      setVoiceNotice('Voice search stopped.');
      return;
    }

    setVoiceOpen(true);
    if (isWebVoiceSearchSupported()) {
      setListening(true);
      const langLabel = language === 'ta' ? 'தமிழ்' : language === 'hi' ? 'हिन्दी' : 'English';
      setVoiceNotice(`Listening (${langLabel})...`);
      recognitionRef.current = startWebVoiceSearch({
        language,
        onTranscript: (text) => {
          setQuery(text);
          setVoiceNotice(`Heard: “${text}”`);
        },
        onError: (msg) => {
          setVoiceNotice(msg);
        },
        onEnd: () => {
          setListening(false);
        },
      });
    } else {
      setVoiceNotice(
        'Native microphone capture requires a speech-recognition build. Use your keyboard mic button or tap a Tamil/English phrase below.',
      );
    }
  };

  return (
    <View style={styles.container}>
      <AppInput
        label="Universal Search"
        placeholder="Search in English, தமிழ், or हिन्दी..."
        value={query}
        onChangeText={setQuery}
        leftIcon="search-outline"
        rightIcon={hasQuery ? 'close-circle' : 'mic-outline'}
        rightIconAccessibilityLabel={hasQuery ? 'Clear universal search' : 'Voice search'}
        onRightIconPress={hasQuery ? () => setQuery('') : handleVoicePress}
        helperText="Supports English, தமிழ் & हिन्दी, synonyms, and typo tolerance."
      />

      <View style={styles.row}>
        <AppButton
          label={listening ? 'Stop Listening' : 'Voice Search'}
          variant={listening ? 'danger' : 'outline'}
          size="sm"
          leftIcon={listening ? 'stop-circle-outline' : 'mic-outline'}
          onPress={handleVoicePress}
        />
      </View>

      {voiceOpen ? (
        <AppCard variant="filled">
          <InfoCallout
            variant="info"
            icon="mic-outline"
            title="Voice Search (English / தமிழ் / हिन्दी)"
            message={voiceNotice || 'Tap a spoken phrase below or use your keyboard microphone.'}
          />
          <View style={styles.row}>
            {VOICE_PHRASES.map((phrase) => (
              <AppButton
                key={phrase.query}
                label={phrase.label}
                variant="outline"
                size="sm"
                onPress={() => {
                  setQuery(phrase.query);
                  setVoiceOpen(false);
                }}
              />
            ))}
          </View>
          <AppButton
            label="Close Voice Panel"
            variant="ghost"
            size="sm"
            onPress={() => setVoiceOpen(false)}
          />
        </AppCard>
      ) : null}

      <View style={styles.row}>
        {suggestions.map((sug) => (
          <AppButton
            key={sug.id}
            label={sug.label}
            variant="ghost"
            size="sm"
            onPress={() => setQuery(sug.query)}
          />
        ))}
      </View>

      {hasQuery ? (
        <>
          <View style={styles.row}>
            {FILTER_TYPES.map((type) => (
              <AppButton
                key={type}
                label={SMART_SEARCH_TYPE_LABELS[type]}
                variant={filterType === type ? 'primary' : 'outline'}
                size="sm"
                onPress={() => setFilterType(type)}
              />
            ))}
          </View>

          {results.length === 0 ? (
            <EmptyState
              title="No matching results"
              description={`No offline items matched "${query.trim()}" in ${SMART_SEARCH_TYPE_LABELS[filterType]}. Try switching filter to All or using a Tamil/English synonym.`}
              actionLabel="Clear Search"
              onActionPress={() => {
                setQuery('');
                setFilterType('all');
              }}
            />
          ) : (
            <View style={styles.results}>
              {results.map((item) => (
                <AppCard
                  key={item.id}
                  variant="outlined"
                  accessibilityLabel={`${item.typeLabel}: ${item.title}`}
                  onPress={() => onSelectResult(toDashboardResult(item))}
                >
                  <View style={styles.row}>
                    <StatusBadge label={item.typeLabel} variant={BADGE_VARIANTS[item.entityType]} />
                    {item.matchedVia !== 'exact' ? (
                      <StatusBadge
                        label={MATCH_REASON_LABELS[item.matchedVia]}
                        variant="guidance"
                      />
                    ) : null}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  results: {
    gap: 8,
  },
});
