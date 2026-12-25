import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { AdminDashboardTool } from '@/components/AdminDashboardTool';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';

export function AdminDashboardScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Admin Dashboard"
      subtitle="Guides, schemes, notices, triage & verification"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <AdminDashboardTool />
    </ScreenContainer>
  );
}
