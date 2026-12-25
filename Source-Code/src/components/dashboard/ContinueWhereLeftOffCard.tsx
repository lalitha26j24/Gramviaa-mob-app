import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, StatusBadge } from '@/components';
import { useApp } from '@/store/AppContext';
import { DashboardRoute } from '@/types/dashboard';

export interface ContinueWhereLeftOffCardProps {
  onNavigate: (route: DashboardRoute) => void;
}

export function ContinueWhereLeftOffCard({ onNavigate }: ContinueWhereLeftOffCardProps) {
  const { lastActivity, recentGuides, issueDrafts, checklistItems } = useApp();

  const remainingDocs = checklistItems.filter((item) => !item.checked).length;

  let title = 'Start with Gram Sabha Guidance';
  let subtitle = 'Open your first Panchayat guide to personalize this shortcut.';
  let badgeLabel = 'Suggested Next Step';
  let buttonLabel = 'Open Panchayat Guides';
  let targetRoute: DashboardRoute = '/services';

  if (lastActivity) {
    title = lastActivity.label;
    subtitle = `${lastActivity.subtitle} • ${lastActivity.updatedAt}`;
    badgeLabel = 'Continue Where You Left Off';
    buttonLabel = 'Resume';
    targetRoute = lastActivity.route;
  } else if (issueDrafts.length > 0) {
    title = issueDrafts[0].title;
    subtitle = `Saved local draft (${issueDrafts.length} total) • Not officially submitted`;
    badgeLabel = 'Continue Draft';
    buttonLabel = 'View My Activity';
    targetRoute = '/activity';
  } else if (recentGuides.length > 0) {
    title = recentGuides[0].title;
    subtitle = `Viewed on ${recentGuides[0].visitedAt}`;
    badgeLabel = 'Last Viewed Guide';
    buttonLabel = 'Reopen Guides';
    targetRoute = '/services';
  } else if (remainingDocs > 0) {
    title = 'Prepare Your Document Checklist';
    subtitle = `${remainingDocs} item${remainingDocs === 1 ? '' : 's'} remaining before visiting your local office or e-Sevai.`;
    badgeLabel = 'Document Readiness';
    buttonLabel = 'Review Services';
    targetRoute = '/services';
  }

  return (
    <AppCard variant="filled">
      <View style={styles.row}>
        <StatusBadge label={badgeLabel} variant="official" icon="play-circle-outline" />
      </View>
      <AppText variant="h3" color="brand" accessibilityRole="header">
        {title}
      </AppText>
      <AppText variant="body" color="secondary">
        {subtitle}
      </AppText>
      <AppButton
        label={buttonLabel}
        variant="primary"
        size="sm"
        rightIcon="arrow-forward"
        onPress={() => onNavigate(targetRoute)}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
