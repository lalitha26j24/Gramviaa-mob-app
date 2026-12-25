import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { VillageDevelopmentTool } from '@/components/VillageDevelopmentTool';

export function VillageDevelopmentScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Village Development"
      subtitle="Public Panchayat plans & Gram Sabha companion"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <VillageDevelopmentTool />
    </ScreenContainer>
  );
}
