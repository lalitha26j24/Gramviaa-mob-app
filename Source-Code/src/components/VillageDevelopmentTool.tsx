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
import {
  DEVELOPMENT_SECTOR_LABELS,
  GRAM_SABHA_AWARENESS_POINTS,
  GRAM_SABHA_TOPICS,
  PUBLIC_DEVELOPMENT_SOURCES,
} from '@/data/development';
import { useApp } from '@/store/AppContext';
import { DevelopmentSector, GramSabhaNoteItem } from '@/types/development';
import {
  filterDevelopmentSources,
  loadGramSabhaNotes,
  saveGramSabhaNotes,
  validateDevelopmentSources,
} from '@/utils/development';
import { openExternalUrl } from '@/utils/links';

type DevTab = 'projects' | 'gram_sabha';

const SECTOR_FILTERS: (DevelopmentSector | 'all')[] = [
  'all',
  'gpdp',
  'roads_infra',
  'water_sanitation',
  'rural_employment',
  'housing_amenities',
];

export function VillageDevelopmentTool() {
  const { location } = useApp();
  const [tab, setTab] = useState<DevTab>('projects');

  // Public development sources filter state
  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<DevelopmentSector | 'all'>('all');

  // Gram Sabha companion state
  const [notes, setNotes] = useState<GramSabhaNoteItem[]>([]);
  const [noteKind, setNoteKind] = useState<'question' | 'suggestion'>('question');
  const [selectedTopic, setSelectedTopic] = useState<string>(GRAM_SABHA_TOPICS[0]);
  const [wardOrStreet, setWardOrStreet] = useState('');
  const [noteText, setNoteText] = useState('');
  const [errorText, setErrorText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    let active = true;
    loadGramSabhaNotes()
      .then((loaded) => {
        if (active) setNotes(loaded);
      })
      .catch(() => {
        // Ignore storage read errors safely.
      });
    return () => {
      active = false;
    };
  }, []);

  const validation = useMemo(() => validateDevelopmentSources(PUBLIC_DEVELOPMENT_SOURCES), []);
  const filteredSources = useMemo(
    () => filterDevelopmentSources(PUBLIC_DEVELOPMENT_SOURCES, query, sector),
    [query, sector],
  );

  const handleSaveNote = () => {
    if (noteText.trim().length < 8) {
      setErrorText('Please enter at least 8 characters describing your question or suggestion.');
      return;
    }

    setErrorText('');
    const nextItem: GramSabhaNoteItem = {
      id: `gs-${Date.now()}`,
      kind: noteKind,
      topic: selectedTopic,
      wardOrStreet: wardOrStreet.trim() || `${location.localBodyName}`,
      text: noteText.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const nextNotes = [nextItem, ...notes];
    setNotes(nextNotes);
    void saveGramSabhaNotes(nextNotes);

    setNoteText('');
    setWardOrStreet('');
    setStatusMessage(
      noteKind === 'question'
        ? 'Question saved locally for your next Gram Sabha meeting.'
        : 'Citizen suggestion saved locally — bring or present it at Gram Sabha.',
    );
  };

  const handleDeleteNote = (id: string) => {
    const nextNotes = notes.filter((n) => n.id !== id);
    setNotes(nextNotes);
    void saveGramSabhaNotes(nextNotes);
    setStatusMessage('Saved note removed.');
  };

  return (
    <View style={styles.container}>
      <View style={styles.chipRow}>
        <AppButton
          label="Development Plans & Sources"
          leftIcon="leaf-outline"
          size="sm"
          variant={tab === 'projects' ? 'primary' : 'outline'}
          onPress={() => setTab('projects')}
        />
        <AppButton
          label="Gram Sabha Companion"
          leftIcon="people-outline"
          size="sm"
          variant={tab === 'gram_sabha' ? 'primary' : 'outline'}
          onPress={() => setTab('gram_sabha')}
        />
      </View>

      {tab === 'projects' ? (
        <>
          <InfoCallout
            variant={validation.valid ? 'official' : 'warning'}
            icon="shield-checkmark-outline"
            title="Verified Public Transparency Portals"
            message={`Explore ${validation.totalCount} official Panchayat project & development plan sources for ${location.localBodyName}, ${location.districtName}. Gramvia never displays fabricated budgets, contractor names, or fake completion percentages — inspect live village records directly on the official portals below.`}
          />

          <AppInput
            label="Search Development Plans & Projects"
            placeholder="e.g., GPDP, eGramSwaraj, Water, MGNREGA, Housing"
            value={query}
            onChangeText={setQuery}
            leftIcon="search-outline"
            rightIcon={query ? 'close-circle' : undefined}
            rightIconAccessibilityLabel="Clear development search"
            onRightIconPress={() => setQuery('')}
          />

          <View style={styles.chipRow}>
            {SECTOR_FILTERS.map((item) => (
              <AppButton
                key={item}
                label={DEVELOPMENT_SECTOR_LABELS[item]}
                size="sm"
                variant={sector === item ? 'secondary' : 'outline'}
                onPress={() => setSector(item)}
              />
            ))}
          </View>

          <SectionHeader
            title={`Public Development Sources (${filteredSources.length})`}
            subtitle="Open official portals to inspect village-specific works and budgets"
          />

          {filteredSources.length === 0 ? (
            <EmptyState
              title="No matching development sources"
              description="Try clearing your search or switching back to All Sectors."
              actionLabel="Clear Filters"
              onActionPress={() => {
                setQuery('');
                setSector('all');
              }}
            />
          ) : (
            <View style={styles.list}>
              {filteredSources.map((src) => (
                <AppCard key={src.id} variant="elevated">
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={DEVELOPMENT_SECTOR_LABELS[src.sector]}
                      variant="success"
                      icon="leaf-outline"
                    />
                    <StatusBadge label={`Verified: ${src.lastVerifiedDate}`} variant="info" />
                  </View>

                  <AppText variant="h3" color="brand" accessibilityRole="header">
                    {src.title}
                  </AppText>
                  <AppText variant="caption" color="muted">
                    {src.department}
                  </AppText>
                  <AppText variant="body" color="secondary">
                    {src.summary}
                  </AppText>

                  <View style={styles.block}>
                    <AppText variant="label" color="primary">
                      What you can verify publicly:
                    </AppText>
                    {src.whatYouCanCheck.map((item) => (
                      <AppText key={item} variant="caption" color="secondary">
                        • {item}
                      </AppText>
                    ))}
                  </View>

                  <AppText variant="caption" color="muted">
                    {src.statusNote}
                  </AppText>

                  <AppButton
                    label={src.officialPortalLabel}
                    variant="primary"
                    size="sm"
                    leftIcon="open-outline"
                    onPress={() => openExternalUrl(src.officialPortalUrl)}
                  />
                </AppCard>
              ))}
            </View>
          )}
        </>
      ) : (
        <>
          <InfoCallout
            variant="official"
            icon="people-outline"
            title="Gram Sabha Companion"
            message={`Prepare constructively for Gram Sabha meetings in ${location.localBodyName}. Notes and suggestions saved here remain private on your device until you present them in the meeting or submit officially.`}
          />

          {/* Meeting Awareness */}
          <SectionHeader
            title="1. Meeting Awareness"
            subtitle="Know your rights before attending"
          />
          <AppCard variant="elevated">
            {GRAM_SABHA_AWARENESS_POINTS.map((point) => (
              <AppText key={point} variant="body" color="secondary">
                • {point}
              </AppText>
            ))}
          </AppCard>

          {/* Question & Suggestion Builder */}
          <SectionHeader
            title="2. Prepare a Question or Citizen Suggestion"
            subtitle="Save locally to read out or submit at Gram Sabha"
          />
          <AppCard variant="elevated">
            <View style={styles.chipRow}>
              <AppButton
                label="Prepare Question"
                size="sm"
                leftIcon="help-circle-outline"
                variant={noteKind === 'question' ? 'primary' : 'outline'}
                onPress={() => setNoteKind('question')}
              />
              <AppButton
                label="Citizen Suggestion"
                size="sm"
                leftIcon="bulb-outline"
                variant={noteKind === 'suggestion' ? 'secondary' : 'outline'}
                onPress={() => setNoteKind('suggestion')}
              />
            </View>

            <AppText variant="label" color="primary">
              Topic:
            </AppText>
            <View style={styles.chipRow}>
              {GRAM_SABHA_TOPICS.map((topic) => (
                <AppButton
                  key={topic}
                  label={topic}
                  size="sm"
                  variant={selectedTopic === topic ? 'secondary' : 'outline'}
                  onPress={() => setSelectedTopic(topic)}
                />
              ))}
            </View>

            <AppInput
              label="Ward / Street / Landmark (Optional)"
              placeholder="e.g., Ward 3, Near Bus Shelter"
              value={wardOrStreet}
              onChangeText={setWardOrStreet}
            />
            <AppInput
              label={
                noteKind === 'question'
                  ? 'Your Gram Sabha Question'
                  : 'Your Village Improvement Suggestion'
              }
              placeholder={
                noteKind === 'question'
                  ? 'e.g., When will the East Street pipeline leak repair be scheduled?'
                  : 'e.g., Request solar streetlights along the school route in Ward 3.'
              }
              value={noteText}
              onChangeText={(text) => {
                setNoteText(text);
                if (errorText) setErrorText('');
              }}
              multiline
              numberOfLines={3}
              errorText={errorText || undefined}
              helperText="Do not include Aadhaar, OTP, or banking details."
              required
            />
            <AppButton
              label={noteKind === 'question' ? 'Save Question Locally' : 'Save Suggestion Locally'}
              leftIcon="save-outline"
              onPress={handleSaveNote}
              fullWidth
            />
            {statusMessage ? (
              <InfoCallout variant="success" title="Saved Locally" message={statusMessage} />
            ) : null}
          </AppCard>

          {/* Saved Notes List */}
          <SectionHeader
            title={`3. My Gram Sabha Notes (${notes.length})`}
            subtitle="Carry these notes to your village meeting"
          />
          {notes.length === 0 ? (
            <EmptyState
              title="No questions or suggestions saved yet"
              description="Prepare a clear question or village improvement suggestion above to take to the next Gram Sabha."
            />
          ) : (
            <View style={styles.list}>
              {notes.map((item) => (
                <AppCard key={item.id} variant="outlined">
                  <View style={styles.chipRow}>
                    <StatusBadge
                      label={item.kind === 'question' ? 'Question' : 'Citizen Suggestion'}
                      variant={item.kind === 'question' ? 'info' : 'success'}
                    />
                    <StatusBadge label={item.topic} variant="guidance" />
                  </View>
                  <AppText variant="body" color="primary">
                    {item.text}
                  </AppText>
                  <AppText variant="caption" color="muted">
                    {item.wardOrStreet} • Saved: {item.createdAt} • Local note only
                  </AppText>
                  <AppButton
                    label="Delete Note"
                    variant="ghost"
                    size="sm"
                    leftIcon="trash-outline"
                    onPress={() => handleDeleteNote(item.id)}
                  />
                </AppCard>
              ))}
            </View>
          )}
        </>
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
  block: {
    gap: 3,
  },
});
