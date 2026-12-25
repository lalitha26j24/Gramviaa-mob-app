import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { OfficeFinderTool } from '@/components/OfficeFinderTool';

export function OfficeFinderScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Government Office Finder"
      subtitle="Panchayat, BDO, Collectorate & e-Sevai"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <OfficeFinderTool />
    </ScreenContainer>
  );
}
