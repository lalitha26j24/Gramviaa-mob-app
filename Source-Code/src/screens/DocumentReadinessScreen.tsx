import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { DocumentReadinessWizard } from '@/components/DocumentReadinessWizard';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';

export interface DocumentReadinessScreenProps {
  initialTemplateId?: string;
}

export function DocumentReadinessScreen({ initialTemplateId }: DocumentReadinessScreenProps) {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Document Readiness Finder"
      subtitle="Interactive preparation score (not official approval)"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <DocumentReadinessWizard initialTemplateId={initialTemplateId} />
    </ScreenContainer>
  );
}
