import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { IntegrationsHubPanel } from '@/components/IntegrationsHubPanel';

export function IntegrationsHubScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Backend & Integrations"
      subtitle="API health, SecureStore, AI, Maps, DigiLocker & BHASHINI"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <IntegrationsHubPanel />
    </ScreenContainer>
  );
}
