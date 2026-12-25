import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { SchemeFinderTool } from '@/components/SchemeFinderTool';

export function SchemeFinderScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Scheme Finder"
      subtitle="Central & Tamil Nadu welfare schemes"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <SchemeFinderTool />
    </ScreenContainer>
  );
}
