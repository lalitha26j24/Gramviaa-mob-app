import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { ApplicationPreparationTool } from '@/components/ApplicationPreparationTool';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { LetterType } from '@/types/applicationPreparation';

export interface ApplicationPreparationScreenProps {
  initialType?: LetterType;
}

export function ApplicationPreparationScreen({
  initialType = 'application',
}: ApplicationPreparationScreenProps) {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Application Preparation"
      subtitle="Draft letters, notes, printable summaries & PDF"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <ApplicationPreparationTool initialType={initialType} />
    </ScreenContainer>
  );
}
