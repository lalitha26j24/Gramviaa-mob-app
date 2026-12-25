import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { DOCUMENT_READINESS_TEMPLATES } from '@/data/documentReadiness';
import { TOUCH_TARGET_MIN, useTheme } from '@/theme';
import { evaluateDocumentReadiness } from '@/utils/documentReadiness';
import { openExternalUrl } from '@/utils/links';

export interface DocumentReadinessWizardProps {
  initialTemplateId?: string;
}

export function DocumentReadinessWizard({ initialTemplateId }: DocumentReadinessWizardProps) {
  const { theme } = useTheme();
  const initialTemplate =
    DOCUMENT_READINESS_TEMPLATES.find((item) => item.id === initialTemplateId) ??
    DOCUMENT_READINESS_TEMPLATES[0];

  const [selectedTemplateId, setSelectedTemplateId] = useState(initialTemplate.id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checkedDocIds, setCheckedDocIds] = useState<Set<string>>(() => new Set());

  const template = useMemo(
    () =>
      DOCUMENT_READINESS_TEMPLATES.find((item) => item.id === selectedTemplateId) ??
      DOCUMENT_READINESS_TEMPLATES[0],
    [selectedTemplateId],
  );

  const evaluation = useMemo(
    () => evaluateDocumentReadiness(template, answers, checkedDocIds),
    [template, answers, checkedDocIds],
  );

  const handleSelectTemplate = (id: string) => {
    setSelectedTemplateId(id);
    setAnswers({});
    setCheckedDocIds(new Set());
  };

  const handleAnswer = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleToggleDoc = (docId: string) => {
    setCheckedDocIds((prev) => {
      const next = new Set(prev);
      if (next.has(docId)) {
        next.delete(docId);
      } else {
        next.add(docId);
      }
      return next;
    });
  };

  const handleReset = () => {
    setAnswers({});
    setCheckedDocIds(new Set());
  };

  const scoreColor =
    evaluation.scorePercent === 100
      ? theme.colors.success
      : evaluation.scorePercent >= 50
        ? theme.colors.warning
        : theme.colors.error;

  const scoreBadgeVariant =
    evaluation.scorePercent === 100
      ? 'success'
      : evaluation.scorePercent >= 50
        ? 'warning'
        : 'error';

  return (
    <View style={styles.container}>
      <InfoCallout
        variant="guidance"
        icon="information-circle-outline"
        title="Preparation Score — Not Approval"
        message={evaluation.disclaimer}
      />

      {/* Step 1: Select Service */}
      <SectionHeader
        title="1. Select a Service"
        subtitle="Choose the service you want to prepare documents for"
      />
      <View style={styles.chipRow}>
        {DOCUMENT_READINESS_TEMPLATES.map((item) => (
          <AppButton
            key={item.id}
            label={item.serviceName}
            size="sm"
            variant={item.id === selectedTemplateId ? 'primary' : 'outline'}
            onPress={() => handleSelectTemplate(item.id)}
          />
        ))}
      </View>

      {/* Step 2: Simple Service-Based Questions */}
      <SectionHeader
        title="2. Answer Simple Questions"
        subtitle="Your answers adjust required documents, prerequisites, and warnings"
      />
      <View style={styles.list}>
        {template.questions.map((question) => (
          <AppCard key={question.id} variant="outlined">
            <AppText variant="bodyStrong" color="primary">
              {question.prompt}
            </AppText>
            <View style={styles.chipRow}>
              {question.options.map((opt) => (
                <AppButton
                  key={opt.id}
                  label={opt.label}
                  size="sm"
                  variant={answers[question.id] === opt.id ? 'secondary' : 'outline'}
                  onPress={() => handleAnswer(question.id, opt.id)}
                />
              ))}
            </View>
          </AppCard>
        ))}
      </View>

      {/* Preparation Score Summary Card */}
      <AppCard variant="elevated">
        <View style={styles.scoreHeader}>
          <View style={styles.scoreTextBlock}>
            <AppText variant="overline" color="muted" uppercase>
              Preparation Score
            </AppText>
            <AppText
              variant="display"
              style={{ color: scoreColor }}
              accessibilityLabel={`Readiness ${evaluation.scorePercent}%`}
            >
              Readiness {evaluation.scorePercent}%
            </AppText>
            <AppText variant="caption" color="secondary">
              {evaluation.readyCount} of {evaluation.totalCount} required documents checked as ready
            </AppText>
          </View>
          <StatusBadge
            label={
              evaluation.scorePercent === 100
                ? 'Checklist Complete'
                : evaluation.scorePercent >= 50
                  ? 'In Progress'
                  : 'Needs Preparation'
            }
            variant={scoreBadgeVariant}
          />
        </View>

        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: evaluation.scorePercent }}
          style={[
            styles.progressTrack,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderRadius: theme.radii.pill,
            },
          ]}
        >
          <View
            style={[
              styles.progressFill,
              {
                width: `${evaluation.scorePercent}%`,
                backgroundColor: scoreColor,
                borderRadius: theme.radii.pill,
              },
            ]}
          />
        </View>

        <AppText variant="caption" color="muted">
          {evaluation.disclaimer}
        </AppText>

        <View style={styles.chipRow}>
          <AppButton label="Reset Checklist" variant="ghost" size="sm" onPress={handleReset} />
        </View>
      </AppCard>

      {/* Step 3: Required & Missing Documents */}
      <SectionHeader
        title="3. Required Documents Checklist"
        subtitle="Tap each document you already have ready"
      />
      <View style={styles.list}>
        {evaluation.requiredDocuments.map((doc) => {
          const isReady = checkedDocIds.has(doc.id);
          return (
            <Pressable
              key={doc.id}
              onPress={() => handleToggleDoc(doc.id)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isReady }}
              accessibilityLabel={doc.name}
              style={[
                styles.docRow,
                {
                  backgroundColor: isReady
                    ? theme.colors.successSoft
                    : theme.colors.surfaceElevated,
                  borderColor: isReady ? theme.colors.success : theme.colors.border,
                  borderWidth: theme.borderWidth,
                  borderRadius: theme.radii.md,
                },
              ]}
            >
              <Ionicons
                name={isReady ? 'checkbox' : 'square-outline'}
                size={22}
                color={isReady ? theme.colors.success : theme.colors.textSecondary}
              />
              <View style={styles.docText}>
                <AppText variant="bodyStrong" color={isReady ? 'success' : 'primary'}>
                  {doc.name}
                </AppText>
                <AppText variant="caption" color="secondary">
                  {doc.reason}
                </AppText>
                <View style={styles.chipRow}>
                  <StatusBadge
                    label={isReady ? 'Ready' : 'Missing'}
                    variant={isReady ? 'success' : 'error'}
                  />
                  {doc.addedByAnswer ? (
                    <StatusBadge label={`Added: ${doc.addedByAnswer}`} variant="info" />
                  ) : null}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Missing Documents Summary */}
      <AppCard variant="filled">
        <AppText variant="h3" color="brand">
          Missing Documents ({evaluation.missingDocuments.length})
        </AppText>
        {evaluation.missingDocuments.length === 0 ? (
          <AppText variant="body" color="success">
            All listed preparation items are checked off. Confirm exact local office rules before
            visiting.
          </AppText>
        ) : (
          evaluation.missingDocuments.map((doc) => (
            <AppText key={doc.id} variant="body" color="error">
              • {doc.name}
            </AppText>
          ))
        )}
      </AppCard>

      {/* Additional Prerequisites */}
      <SectionHeader
        title="Additional Prerequisites"
        subtitle="Check these before submitting your application"
      />
      <AppCard variant="outlined">
        {evaluation.prerequisites.map((item) => (
          <AppText key={item} variant="body" color="secondary">
            • {item}
          </AppText>
        ))}
      </AppCard>

      {/* Responsible Office & Official Link */}
      <SectionHeader title="Responsible Office & Official Portal" />
      <AppCard variant="elevated">
        <StatusBadge label={template.category} variant="official" />
        <AppText variant="h3" color="brand">
          {template.responsibleOffice}
        </AppText>
        <AppText variant="caption" color="muted">
          Last verified reference: {template.lastVerifiedDate}
        </AppText>
        <AppButton
          label={template.officialPortalLabel}
          variant="primary"
          size="sm"
          leftIcon="open-outline"
          onPress={() => openExternalUrl(template.officialPortalUrl)}
        />
      </AppCard>

      {/* Application Preparation Steps */}
      <SectionHeader title="Application Preparation Steps" />
      <AppCard variant="outlined">
        {template.preparationSteps.map((step, index) => (
          <AppText key={step} variant="body" color="secondary">
            {index + 1}. {step}
          </AppText>
        ))}
      </AppCard>

      {/* Warnings */}
      <InfoCallout
        variant="warning"
        title="Important Warnings & Reminders"
        message={evaluation.warnings.map((w) => `• ${w}`).join('\n')}
      />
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
  scoreHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  scoreTextBlock: {
    flex: 1,
    minWidth: 200,
    gap: 2,
  },
  progressTrack: {
    height: 12,
    width: '100%',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 12,
    minHeight: TOUCH_TARGET_MIN,
  },
  docText: {
    flex: 1,
    gap: 4,
  },
});
