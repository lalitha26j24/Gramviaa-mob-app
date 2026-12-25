import { useRouter } from 'expo-router';

import { AppHeader, EmptyState, ScreenContainer } from '@/components';
import { FamilyAssistanceBanner } from '@/components/FamilyAssistanceBanner';
import { InteractiveGuideView } from '@/components/InteractiveGuideView';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { useApp } from '@/store/AppContext';

export interface InteractiveGuideScreenProps {
  guideId: string;
}

export function InteractiveGuideScreen({ guideId }: InteractiveGuideScreenProps) {
  const router = useRouter();
  const { recordGuideVisit } = useApp();

  const guide = INTERACTIVE_GUIDES.find((g) => g.id === guideId);

  const header = (
    <AppHeader
      title="Interactive Guide"
      subtitle={guide ? guide.category : 'Guide not found'}
      onBackPress={() => router.back()}
    />
  );

  return (
    <ScreenContainer header={header}>
      <FamilyAssistanceBanner />
      {guide ? (
        <InteractiveGuideView
          key={guide.id}
          guide={guide}
          onSelectRelatedGuide={(nextId) => {
            const target = INTERACTIVE_GUIDES.find((g) => g.id === nextId);
            if (target) {
              recordGuideVisit(target.id, target.title);
            }
            router.push(`/guides/${nextId}`);
          }}
        />
      ) : (
        <EmptyState
          title="Guide not found"
          description="Return to Services to browse available interactive citizen guides."
          actionLabel="Back to Services"
          onActionPress={() => router.push('/services')}
        />
      )}
    </ScreenContainer>
  );
}
