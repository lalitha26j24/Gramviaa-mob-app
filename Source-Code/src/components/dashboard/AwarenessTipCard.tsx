import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppText, StatusBadge } from '@/components';
import { CITIZEN_AWARENESS_TIPS } from '@/data/dashboardData';

export function AwarenessTipCard() {
  const [tipIndex, setTipIndex] = useState(0);
  const tip = CITIZEN_AWARENESS_TIPS[tipIndex] ?? CITIZEN_AWARENESS_TIPS[0];

  const handleNext = () => {
    setTipIndex((prev) => (prev + 1) % CITIZEN_AWARENESS_TIPS.length);
  };

  return (
    <AppCard variant="outlined">
      <View style={styles.topRow}>
        <StatusBadge
          label={`Tip ${tipIndex + 1} of ${CITIZEN_AWARENESS_TIPS.length}`}
          variant="guidance"
          icon={tip.icon}
        />
        <AppButton
          label="Next Tip"
          variant="ghost"
          size="sm"
          rightIcon="arrow-forward"
          onPress={handleNext}
        />
      </View>
      <AppText variant="h3" color="brand">
        {tip.title}
      </AppText>
      <AppText variant="body" color="secondary">
        {tip.message}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
});
