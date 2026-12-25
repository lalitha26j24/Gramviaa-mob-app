import { useLocalSearchParams } from 'expo-router';

import { InteractiveGuideScreen } from '@/screens/InteractiveGuideScreen';

export default function InteractiveGuideRoute() {
  const params = useLocalSearchParams<{ id?: string }>();
  const guideId = typeof params.id === 'string' ? params.id : '';
  return <InteractiveGuideScreen guideId={guideId} />;
}
