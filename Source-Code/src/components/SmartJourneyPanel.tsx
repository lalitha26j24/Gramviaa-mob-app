import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { SMART_SERVICE_JOURNEYS } from '@/data/smartJourneys';
import { resolveJourneyOutcome } from '@/utils/servicesExplorer';

export interface SmartJourneyPanelProps {
  onOpenServiceCategory?: (serviceId: string, serviceName: string) => void;
}

export function SmartJourneyPanel({ onOpenServiceCategory }: SmartJourneyPanelProps) {
  const [selectedJourneyId, setSelectedJourneyId] = useState(SMART_SERVICE_JOURNEYS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const journey = useMemo(
    () =>
      SMART_SERVICE_JOURNEYS.find((j) => j.id === selectedJourneyId) ?? SMART_SERVICE_JOURNEYS[0],
    [selectedJourneyId],
  );

  const matchedServices = useMemo(
    () =>
      journey.likelyServiceIds
        .map((id) => GOVERNMENT_SERVICES_CATALOG.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [journey],
  );

  const outcome = useMemo(() => resolveJourneyOutcome(journey, answers), [journey, answers]);

  const handleSelectJourney = (id: string) => {
    setSelectedJourneyId(id);
    setAnswers({});
  };

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="official"
        icon="compass-outline"
        title="Problem-First Smart Service Journey"
        message="Choose your real-life situation below — Gramvia identifies likely services, asks clarifying questions, and prepares a tailored document checklist."
      />

      <SectionHeader
        title="1. What do you need help with?"
        subtitle="Select a problem statement in plain words"
      />
      <View style={styles.chipRow}>
        {SMART_SERVICE_JOURNEYS.map((item) => (
          <AppButton
            key={item.id}
            label={item.shortLabel}
            leftIcon={item.icon}
            size="sm"
            variant={item.id === selectedJourneyId ? 'primary' : 'outline'}
            onPress={() => handleSelectJourney(item.id)}
          />
        ))}
      </View>

      <AppCard variant="elevated">
        <StatusBadge label="Selected Situation" variant="guidance" icon={journey.icon} />
        <AppText variant="h2" color="brand" accessibilityRole="header">
          “{journey.problemStatement}”
        </AppText>
        <AppText variant="body" color="secondary">
          {journey.processExplanation}
        </AppText>

        {journey.safetyNote ? (
          <InfoCallout variant="warning" title="Important Note" message={journey.safetyNote} />
        ) : null}
      </AppCard>

      <SectionHeader
        title="2. Quick Clarifying Questions"
        subtitle="Answer to personalize your document checklist"
      />
      <View style={styles.list}>
        {journey.questions.map((q) => (
          <AppCard key={q.id} variant="outlined">
            <AppText variant="bodyStrong" color="primary">
              {q.prompt}
            </AppText>
            <View style={styles.chipRow}>
              {q.options.map((opt) => (
                <AppButton
                  key={opt.id}
                  label={opt.label}
                  size="sm"
                  variant={answers[q.id] === opt.id ? 'secondary' : 'outline'}
                  onPress={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                />
              ))}
            </View>
          </AppCard>
        ))}
      </View>

      <SectionHeader
        title="3. Likely Government Services"
        subtitle="Tap a service to view its full guide in Explorer"
      />
      <View style={styles.list}>
        {matchedServices.map((srv) => (
          <AppCard
            key={srv.id}
            variant="elevated"
            accessibilityLabel={`Open service: ${srv.name}`}
            onPress={() => onOpenServiceCategory?.(srv.id, srv.name)}
          >
            <View style={styles.chipRow}>
              <StatusBadge label={srv.applicationMethod} variant="info" />
            </View>
            <AppText variant="h3" color="brand">
              {srv.name}
            </AppText>
            <AppText variant="caption" color="secondary">
              {srv.responsibleAuthority}
            </AppText>
          </AppCard>
        ))}
      </View>

      <SectionHeader
        title="4. Tailored Document Checklist"
        subtitle={`${outcome.checklist.length} recommended document${outcome.checklist.length === 1 ? '' : 's'}`}
      />
      <AppCard variant="filled">
        {outcome.checklist.map((doc) => (
          <AppText key={doc} variant="body" color="primary">
            ☐ {doc}
          </AppText>
        ))}
        {outcome.notes.length > 0 ? (
          <View style={styles.notes}>
            <AppText variant="label" color="brand">
              Guidance Based on Your Answers:
            </AppText>
            {outcome.notes.map((note) => (
              <AppText key={note} variant="caption" color="secondary">
                • {note}
              </AppText>
            ))}
          </View>
        ) : null}
      </AppCard>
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
  notes: {
    gap: 4,
    paddingTop: 6,
  },
});
