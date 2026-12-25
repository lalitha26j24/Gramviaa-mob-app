import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { OfflineFamilyTool } from '@/components/OfflineFamilyTool';

export function OfflineFamilyScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Offline & Family Mode"
      subtitle="Saved vault, sync queue & separate profiles"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <OfflineFamilyTool />
    </ScreenContainer>
  );
}
