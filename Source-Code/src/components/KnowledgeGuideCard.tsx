import { useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppText,
  InfoCallout,
  StatusBadge,
  StatusBadgeVariant,
} from '@/components';
import { PanchayatKnowledgeEntry } from '@/types/knowledge';
import { getContentFreshness, KNOWLEDGE_CATEGORY_LABELS } from '@/utils/knowledgeValidation';

export interface KnowledgeGuideCardProps {
  entry: PanchayatKnowledgeEntry;
  defaultExpanded?: boolean;
  referenceDate?: Date;
}

export function KnowledgeGuideCard({
  entry,
  defaultExpanded = false,
  referenceDate,
}: KnowledgeGuideCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const freshness = getContentFreshness(entry, referenceDate);

  const badgeVariant: StatusBadgeVariant =
    freshness.effectiveStatus === 'expired'
      ? 'error'
      : freshness.effectiveStatus === 'needs_review'
        ? 'warning'
        : 'official';

  const handleOpenLink = (url: string) => {
    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        }
        return undefined;
      })
      .catch(() => {
        // Ignore link errors gracefully on unsupported devices/environments.
      });
  };

  return (
    <AppCard variant="elevated">
      <View style={styles.badgeRow}>
        <StatusBadge label={KNOWLEDGE_CATEGORY_LABELS[entry.category]} variant="info" />
        <StatusBadge label={freshness.badgeLabel} variant={badgeVariant} />
        <StatusBadge
          label={
            entry.sourceVerification.sourceType === 'official'
              ? 'Official Source'
              : 'General Guidance'
          }
          variant={entry.sourceVerification.sourceType === 'official' ? 'official' : 'guidance'}
        />
      </View>

      <AppText variant="h3" color="brand" accessibilityRole="header">
        {entry.topicName}
      </AppText>
      <AppText variant="body" color="secondary">
        {entry.simpleExplanation}
      </AppText>

      <AppText variant="caption" color="muted">
        Office: {entry.responsibleOffice} • Last verified: {entry.lastVerifiedDate}
      </AppText>

      {freshness.isExpired || freshness.isExpiringSoon ? (
        <InfoCallout
          variant={freshness.isExpired ? 'error' : 'warning'}
          title={freshness.isExpired ? 'Content Review Overdue' : 'Re-Verification Upcoming'}
          message={freshness.warningMessage ?? ''}
        />
      ) : null}

      <AppButton
        label={expanded ? 'Hide Full Guide' : 'View Full Guide'}
        variant={expanded ? 'outline' : 'secondary'}
        size="sm"
        rightIcon={expanded ? 'chevron-up' : 'chevron-down'}
        onPress={() => setExpanded((prev) => !prev)}
      />

      {expanded ? (
        <View style={styles.details}>
          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Eligibility
            </AppText>
            <AppText variant="body" color="secondary">
              {entry.eligibility}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Required Documents
            </AppText>
            {entry.requiredDocuments.map((doc) => (
              <AppText key={doc} variant="body" color="secondary">
                • {doc}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Application / Action Procedure
            </AppText>
            {entry.applicationProcedure.map((step, index) => (
              <AppText key={step} variant="body" color="secondary">
                {index + 1}. {step}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Official Fees
            </AppText>
            <StatusBadge
              label={entry.officialFees.verified ? 'Verified Fee Note' : 'Confirm Locally'}
              variant={entry.officialFees.verified ? 'success' : 'warning'}
            />
            <AppText variant="body" color="secondary">
              {entry.officialFees.note}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Expected Timelines
            </AppText>
            <StatusBadge
              label={entry.expectedTimelines.verified ? 'Verified Timeline' : 'Confirm Locally'}
              variant={entry.expectedTimelines.verified ? 'success' : 'warning'}
            />
            <AppText variant="body" color="secondary">
              {entry.expectedTimelines.note}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Common Mistakes to Avoid
            </AppText>
            {entry.commonMistakes.map((mistake) => (
              <AppText key={mistake} variant="body" color="secondary">
                • {mistake}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Official Reference Links
            </AppText>
            {entry.officialReferenceLinks.map((ref) => (
              <AppButton
                key={ref.url}
                label={ref.label}
                variant="outline"
                size="sm"
                leftIcon="open-outline"
                onPress={() => handleOpenLink(ref.url)}
              />
            ))}
          </View>

          <InfoCallout
            variant="info"
            title="Source Verification Metadata"
            message={`Reviewed via ${entry.sourceVerification.verifiedBy} (${entry.sourceVerification.jurisdiction}). Review cycle: every ${entry.sourceVerification.reviewCycleDays} days.`}
            sourceLabel={entry.officialReferenceLinks[0]?.label}
            lastVerifiedDate={entry.lastVerifiedDate}
          />
        </View>
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  details: {
    gap: 14,
    paddingTop: 8,
  },
  block: {
    gap: 4,
  },
});
