import { useRouter } from 'expo-router';

import { AppHeader, ScreenContainer } from '@/components';
import { DocumentScannerTool } from '@/components/DocumentScannerTool';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';

export function DocumentScannerScreen() {
  const router = useRouter();

  const header = (
    <AppHeader
      title="Smart Document Scanner"
      subtitle="Scan, classify, preview & organize securely"
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      <DocumentScannerTool />
    </ScreenContainer>
  );
}
