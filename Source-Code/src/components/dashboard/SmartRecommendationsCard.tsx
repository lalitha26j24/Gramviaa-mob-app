import { StyleSheet, View } from 'react-native';

import { InfoCard, SectionHeader } from '@/components';
import { useApp } from '@/store/AppContext';
import { DashboardRoute } from '@/types/dashboard';
import { buildSmartRecommendations } from '@/utils/recommendations';

interface SmartRecommendationsCardProps {
  onNavigate: (route: DashboardRoute) => void;
}

export function SmartRecommendationsCard({ onNavigate }: SmartRecommendationsCardProps) {
  const { recentGuides, issueDrafts, checklistItems } = useApp();
  const hasUncheckedChecklist = checklistItems.some((item) => !item.checked);

  const recommendations = buildSmartRecommendations({
    recentGuides,
    issueDrafts,
    hasUncheckedChecklist,
  });

  return (
    <View style={styles.container}>
      <SectionHeader
        title="Smart Recommendations"
        subtitle="Personalized on this device only — privacy-first"
      />
      <View style={styles.list}>
        {recommendations.map((rec) => (
          <InfoCard
            key={rec.id}
            title={rec.title}
            description={rec.reason}
            icon={rec.icon}
            onPress={() => onNavigate(rec.route)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  list: {
    gap: 10,
  },
});
