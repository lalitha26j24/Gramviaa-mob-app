import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, SectionHeader, StatusBadge } from '@/components';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { useApp } from '@/store/AppContext';
import { InteractiveGuide } from '@/types/interactiveGuides';
import { openExternalUrl } from '@/utils/links';
import { buildGuideNarrationText, startReadAloud, stopReadAloud } from '@/utils/readAloud';

export interface InteractiveGuideViewProps {
  guide: InteractiveGuide;
  onSelectRelatedGuide: (guideId: string) => void;
}

export function InteractiveGuideView({ guide, onSelectRelatedGuide }: InteractiveGuideViewProps) {
  const { language } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<0.8 | 0.95 | 1.15>(0.95);
  const [speechNotice, setSpeechNotice] = useState('');

  useEffect(() => {
    stopReadAloud();
    return () => {
      stopReadAloud();
    };
  }, [guide.id]);

  const currentStep = guide.walkthroughSteps[stepIndex] ?? guide.walkthroughSteps[0];
  const totalSteps = guide.walkthroughSteps.length;

  const relatedGuides = guide.relatedGuideIds
    .map((id) => INTERACTIVE_GUIDES.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopReadAloud();
      setIsSpeaking(false);
      setSpeechNotice('Read-aloud stopped.');
      return;
    }

    setIsSpeaking(true);
    setSpeechNotice(`Reading guide summary aloud (${speechRate}x)...`);
    startReadAloud(buildGuideNarrationText(guide), {
      language,
      rate: speechRate,
      onDone: () => {
        setIsSpeaking(false);
        setSpeechNotice('');
      },
      onError: () => {
        setIsSpeaking(false);
        setSpeechNotice('Read-aloud is unavailable on this device.');
      },
    });
  };

  return (
    <View style={styles.container}>
      {/* Read-aloud controls */}
      <AppCard variant="filled">
        <View style={styles.badgeRow}>
          <StatusBadge label={guide.category} variant="info" />
          <StatusBadge label={`Verified: ${guide.lastVerifiedDate}`} variant="guidance" />
        </View>
        <AppText variant="h1" color="brand" accessibilityRole="header">
          {guide.title}
        </AppText>
        <View style={styles.badgeRow}>
          <AppButton
            label={isSpeaking ? 'Stop Read-Aloud' : 'Read Aloud'}
            variant={isSpeaking ? 'danger' : 'secondary'}
            size="sm"
            leftIcon={isSpeaking ? 'stop-circle-outline' : 'volume-high-outline'}
            onPress={handleToggleSpeech}
          />
          <AppButton
            label="Slow"
            variant={speechRate === 0.8 ? 'primary' : 'outline'}
            size="sm"
            onPress={() => setSpeechRate(0.8)}
          />
          <AppButton
            label="Normal"
            variant={speechRate === 0.95 ? 'primary' : 'outline'}
            size="sm"
            onPress={() => setSpeechRate(0.95)}
          />
          <AppButton
            label="Fast"
            variant={speechRate === 1.15 ? 'primary' : 'outline'}
            size="sm"
            onPress={() => setSpeechRate(1.15)}
          />
        </View>
        {speechNotice ? (
          <AppText variant="caption" color="secondary" accessibilityLiveRegion="polite">
            {speechNotice}
          </AppText>
        ) : null}
      </AppCard>

      {/* 1. In simple words */}
      <AppCard variant="elevated">
        <AppText variant="h3" color="brand">
          1. In Simple Words
        </AppText>
        <AppText variant="body" color="primary">
          {guide.inSimpleWords}
        </AppText>
      </AppCard>

      {/* 2. Who can apply? */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          2. Who Can Apply?
        </AppText>
        <AppText variant="body" color="secondary">
          {guide.whoCanApply}
        </AppText>
      </AppCard>

      {/* 3. Required documents */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          3. Required Documents
        </AppText>
        {guide.requiredDocuments.map((doc) => (
          <AppText key={doc} variant="body" color="secondary">
            • {doc}
          </AppText>
        ))}
      </AppCard>

      {/* Interactive walkthrough */}
      <SectionHeader
        title="Interactive Walkthrough"
        subtitle={`Step ${stepIndex + 1} of ${totalSteps}`}
      />
      <AppCard variant="elevated">
        <StatusBadge
          label={`Walkthrough Step ${stepIndex + 1} / ${totalSteps}`}
          variant="official"
          icon="footsteps-outline"
        />
        <AppText variant="h3" color="brand">
          {currentStep.title}
        </AppText>
        <AppText variant="body" color="primary">
          {currentStep.instruction}
        </AppText>
        {currentStep.tip ? (
          <InfoCallout variant="info" title="Helpful Tip" message={currentStep.tip} />
        ) : null}
        <View style={styles.badgeRow}>
          <AppButton
            label="Previous Step"
            variant="outline"
            size="sm"
            disabled={stepIndex === 0}
            onPress={() => setStepIndex((prev) => Math.max(0, prev - 1))}
          />
          <AppButton
            label={stepIndex === totalSteps - 1 ? 'Restart Walkthrough' : 'Next Step'}
            variant="primary"
            size="sm"
            onPress={() => setStepIndex((prev) => (prev === totalSteps - 1 ? 0 : prev + 1))}
          />
        </View>
      </AppCard>

      {/* 4. Step-by-step process */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          4. Step-by-Step Process
        </AppText>
        {guide.stepByStepProcess.map((step, idx) => (
          <AppText key={step} variant="body" color="secondary">
            {idx + 1}. {step}
          </AppText>
        ))}
      </AppCard>

      {/* 5. Where to apply? */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          5. Where to Apply?
        </AppText>
        <AppText variant="body" color="secondary">
          {guide.whereToApply}
        </AppText>
      </AppCard>

      {/* 6. Expected timeline & 7. Official fees */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          6. Expected Timeline
        </AppText>
        <StatusBadge
          label={guide.expectedTimeline.verified ? 'Verified Timeline' : 'Confirm Locally'}
          variant={guide.expectedTimeline.verified ? 'success' : 'warning'}
        />
        <AppText variant="body" color="secondary">
          {guide.expectedTimeline.note}
        </AppText>
      </AppCard>

      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          7. Official Fees
        </AppText>
        <StatusBadge
          label={guide.officialFees.verified ? 'Verified Fee Info' : 'Confirm Locally'}
          variant={guide.officialFees.verified ? 'success' : 'warning'}
        />
        <AppText variant="body" color="secondary">
          {guide.officialFees.note}
        </AppText>
      </AppCard>

      {/* 8. Common mistakes & Common rejection reasons */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          8. Common Mistakes
        </AppText>
        {guide.commonMistakes.map((item) => (
          <AppText key={item} variant="body" color="secondary">
            • {item}
          </AppText>
        ))}
      </AppCard>

      <InfoCallout
        variant="warning"
        title="Common Rejection Reasons"
        message={guide.rejectionReasons.map((r) => `• ${r}`).join('\n')}
      />

      {/* 9. What happens next? */}
      <AppCard variant="outlined">
        <AppText variant="h3" color="brand">
          9. What Happens Next?
        </AppText>
        <AppText variant="body" color="secondary">
          {guide.whatHappensNext}
        </AppText>
      </AppCard>

      {/* Real-life scenarios */}
      <SectionHeader title="Real-Life Scenarios" subtitle="How citizens apply in practice" />
      <View style={styles.list}>
        {guide.realLifeScenarios.map((scenario) => (
          <AppCard key={scenario.id} variant="elevated">
            <AppText variant="h3" color="brand">
              {scenario.title}
            </AppText>
            <AppText variant="body" color="secondary">
              {scenario.situation}
            </AppText>
            <AppText variant="bodyStrong" color="primary">
              Recommended: {scenario.recommendedAction}
            </AppText>
          </AppCard>
        ))}
      </View>

      {/* Sample application */}
      <SectionHeader title="Sample Application" subtitle="Reference format for preparation" />
      <AppCard variant="filled">
        <StatusBadge label="Educational Sample — Not Official Form" variant="warning" />
        <AppText variant="h3" color="brand">
          {guide.sampleApplication.title}
        </AppText>
        <AppText variant="caption" color="muted">
          To: {guide.sampleApplication.addressedTo}
        </AppText>
        <AppText variant="bodyStrong" color="primary">
          Subject: {guide.sampleApplication.subject}
        </AppText>
        {guide.sampleApplication.bodyLines.map((line) => (
          <AppText key={line} variant="body" color="secondary">
            {line}
          </AppText>
        ))}
        <AppText variant="caption" color="muted">
          {guide.sampleApplication.disclaimer}
        </AppText>
      </AppCard>

      {/* 10. Related service */}
      <AppCard variant="elevated">
        <AppText variant="h3" color="brand">
          10. Related Service
        </AppText>
        <AppText variant="bodyStrong" color="primary">
          {guide.relatedService.name}
        </AppText>
        <AppText variant="caption" color="secondary">
          Authority: {guide.relatedService.authority}
        </AppText>
        <AppButton
          label={guide.relatedService.officialPortalLabel}
          variant="outline"
          size="sm"
          leftIcon="open-outline"
          onPress={() => openExternalUrl(guide.relatedService.officialPortalUrl)}
        />
      </AppCard>

      {/* Related guide suggestions */}
      {relatedGuides.length > 0 ? (
        <>
          <SectionHeader
            title="Related Guide Suggestions"
            subtitle="Continue learning with linked guides"
          />
          <View style={styles.list}>
            {relatedGuides.map((rel) => (
              <AppCard
                key={rel.id}
                variant="outlined"
                accessibilityLabel={`Open guide: ${rel.title}`}
                onPress={() => onSelectRelatedGuide(rel.id)}
              >
                <StatusBadge label={rel.category} variant="guidance" />
                <AppText variant="bodyStrong" color="brand">
                  {rel.title}
                </AppText>
              </AppCard>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  list: {
    gap: 10,
  },
});
