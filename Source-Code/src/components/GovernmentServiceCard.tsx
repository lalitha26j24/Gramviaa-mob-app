import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, InfoCallout, StatusBadge } from '@/components';
import { GovernmentServiceItem } from '@/types/servicesExplorer';
import { openExternalUrl } from '@/utils/links';
import { SERVICE_CATEGORY_LABELS } from '@/utils/servicesExplorer';

export interface GovernmentServiceCardProps {
  service: GovernmentServiceItem;
  defaultExpanded?: boolean;
  onExpand?: (service: GovernmentServiceItem) => void;
}

export function GovernmentServiceCard({
  service,
  defaultExpanded = false,
  onExpand,
}: GovernmentServiceCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <AppCard variant="elevated">
      <View style={styles.badgeRow}>
        <StatusBadge label={SERVICE_CATEGORY_LABELS[service.category]} variant="info" />
        <StatusBadge label={service.applicationMethod} variant="guidance" />
      </View>

      <AppText variant="h3" color="brand" accessibilityRole="header">
        {service.name}
      </AppText>
      <AppText variant="body" color="secondary">
        {service.overview}
      </AppText>
      <AppText variant="caption" color="muted">
        Authority: {service.responsibleAuthority} • Verified: {service.lastVerifiedDate}
      </AppText>

      <AppButton
        label={expanded ? 'Hide Service Details' : 'View Service Details'}
        variant={expanded ? 'outline' : 'secondary'}
        size="sm"
        rightIcon={expanded ? 'chevron-up' : 'chevron-down'}
        onPress={() => {
          const next = !expanded;
          setExpanded(next);
          if (next) {
            onExpand?.(service);
          }
        }}
      />

      {expanded ? (
        <View style={styles.details}>
          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Eligibility
            </AppText>
            <AppText variant="body" color="secondary">
              {service.eligibility}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Required Documents
            </AppText>
            {service.documents.map((doc) => (
              <AppText key={doc} variant="body" color="secondary">
                • {doc}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Step-by-Step Procedure
            </AppText>
            {service.stepByStepProcedure.map((step, index) => (
              <AppText key={step} variant="body" color="secondary">
                {index + 1}. {step}
              </AppText>
            ))}
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Fees & Timelines
            </AppText>
            <View style={styles.badgeRow}>
              <StatusBadge
                label={service.feesAndTimelines.feesVerified ? 'Fee Verified' : 'Confirm Fee'}
                variant={service.feesAndTimelines.feesVerified ? 'success' : 'warning'}
              />
              <StatusBadge
                label={
                  service.feesAndTimelines.timelinesVerified
                    ? 'Timeline Verified'
                    : 'Confirm Timeline'
                }
                variant={service.feesAndTimelines.timelinesVerified ? 'success' : 'warning'}
              />
            </View>
            <AppText variant="caption" color="secondary">
              Fees: {service.feesAndTimelines.feesNote}
            </AppText>
            <AppText variant="caption" color="secondary">
              Timelines: {service.feesAndTimelines.timelinesNote}
            </AppText>
          </View>

          <View style={styles.block}>
            <AppText variant="label" color="primary">
              Frequently Asked Questions
            </AppText>
            {service.faqs.map((faq) => (
              <View key={faq.question} style={styles.faqItem}>
                <AppText variant="bodyStrong" color="primary">
                  Q: {faq.question}
                </AppText>
                <AppText variant="body" color="secondary">
                  {faq.answer}
                </AppText>
              </View>
            ))}
          </View>

          <AppButton
            label={service.officialApplicationLabel}
            variant="primary"
            size="sm"
            leftIcon="open-outline"
            onPress={() => openExternalUrl(service.officialApplicationUrl)}
          />

          <InfoCallout
            variant="info"
            title="Source Note"
            message={`Official portal pointer (${service.jurisdiction}). Gramvia is a guidance app — submit applications only on the official portal or authorized office.`}
            lastVerifiedDate={service.lastVerifiedDate}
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
  faqItem: {
    gap: 2,
    paddingTop: 4,
  },
});
