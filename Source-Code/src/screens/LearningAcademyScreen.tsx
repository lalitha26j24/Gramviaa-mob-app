import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { LearningAcademyTool } from '@/components/LearningAcademyTool';

export function LearningAcademyScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Citizen Learning Academy"
      subtitle="Rights, Panchayat lessons, safety & tutorials"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <LearningAcademyTool />
    </ScreenContainer>
  );
}
