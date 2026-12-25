import { InformationSourceType } from '@/types';

export interface GuideScenario {
  id: string;
  title: string;
  situation: string;
  recommendedAction: string;
}

export interface SampleApplication {
  title: string;
  addressedTo: string;
  subject: string;
  bodyLines: string[];
  disclaimer: string;
}

export interface GuideWalkthroughStep {
  id: string;
  title: string;
  instruction: string;
  tip?: string;
}

export interface VerifiableNote {
  verified: boolean;
  note: string;
}

export interface InteractiveGuide {
  id: string;
  title: string;
  category: string;
  inSimpleWords: string;
  whoCanApply: string;
  requiredDocuments: string[];
  stepByStepProcess: string[];
  whereToApply: string;
  expectedTimeline: VerifiableNote;
  officialFees: VerifiableNote;
  commonMistakes: string[];
  whatHappensNext: string;
  relatedService: {
    name: string;
    authority: string;
    officialPortalLabel: string;
    officialPortalUrl: string;
  };
  realLifeScenarios: GuideScenario[];
  sampleApplication: SampleApplication;
  rejectionReasons: string[];
  walkthroughSteps: GuideWalkthroughStep[];
  relatedGuideIds: string[];
  sourceType: InformationSourceType;
  lastVerifiedDate: string; // YYYY-MM-DD
}
