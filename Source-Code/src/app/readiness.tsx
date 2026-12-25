import { useLocalSearchParams } from 'expo-router';

import { DocumentReadinessScreen } from '@/screens/DocumentReadinessScreen';

export default function ReadinessRoute() {
  const params = useLocalSearchParams<{ service?: string }>();
  const initialTemplateId = typeof params.service === 'string' ? params.service : undefined;
  return <DocumentReadinessScreen initialTemplateId={initialTemplateId} />;
}
