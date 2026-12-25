import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { AccessibilityPerformancePanel } from '@/components/AccessibilityPerformancePanel';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';

export function AccessibilityPerformanceScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Accessibility & Performance"
      subtitle="TalkBack, contrast, large text & low-end tuning"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <AccessibilityPerformancePanel />
    </ScreenContainer>
  );
}
