import { IconName } from '@/components/AppButton';
import { IssueDraft } from '@/types';
import { DashboardRoute, RecentGuideVisit } from '@/types/dashboard';

export interface SmartRecommendation {
  id: string;
  title: string;
  reason: string;
  route: DashboardRoute;
  icon: IconName;
}

/**
 * Generates private, on-device personalized recommendations from recent guides
 * and local issue drafts — zero behavioral tracking sent externally.
 */
export function buildSmartRecommendations(input: {
  recentGuides: RecentGuideVisit[];
  issueDrafts: IssueDraft[];
  hasUncheckedChecklist: boolean;
}): SmartRecommendation[] {
  const recs: SmartRecommendation[] = [];

  if (input.hasUncheckedChecklist) {
    recs.push({
      id: 'rec-readiness',
      title: 'Check Document Readiness Score',
      reason: 'Finish your pending checklist items before visiting an office or e-Sevai centre.',
      route: '/readiness',
      icon: 'checkmark-done-circle-outline',
    });
  }

  if (input.issueDrafts.length > 0) {
    recs.push({
      id: 'rec-activity',
      title: `Follow Up on ${input.issueDrafts.length} Local Draft${input.issueDrafts.length === 1 ? '' : 's'}`,
      reason: 'Review saved reference IDs and set personal follow-up reminders.',
      route: '/activity',
      icon: 'time-outline',
    });
  }

  const lastGuide = input.recentGuides[0];
  if (lastGuide) {
    recs.push({
      id: 'rec-prepare',
      title: 'Prepare Application Letter',
      reason: `Based on your recent guide: ${lastGuide.title}.`,
      route: '/prepare',
      icon: 'create-outline',
    });
  }

  recs.push({
    id: 'rec-schemes',
    title: 'Discover Relevant Schemes',
    reason: 'Match Central and Tamil Nadu welfare schemes by simple citizen tags.',
    route: '/schemes',
    icon: 'ribbon-outline',
  });

  recs.push({
    id: 'rec-academy',
    title: 'Digital Seva Learning',
    reason: 'Short tutorials for UMANG, TN e-Sevai, DigiLocker, MyGov, and CPGRAMS.',
    route: '/academy',
    icon: 'school-outline',
  });

  return recs.slice(0, 3);
}
