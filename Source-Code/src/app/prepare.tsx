import { useLocalSearchParams } from 'expo-router';

import { ApplicationPreparationScreen } from '@/screens/ApplicationPreparationScreen';
import { LetterType } from '@/types/applicationPreparation';

export default function PrepareRoute() {
  const params = useLocalSearchParams<{ type?: string }>();
  const initialType: LetterType = params.type === 'complaint' ? 'complaint' : 'application';
  return <ApplicationPreparationScreen initialType={initialType} />;
}
