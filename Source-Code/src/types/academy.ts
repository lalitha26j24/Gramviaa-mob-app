import { IconName } from '@/components/AppButton';

export type AcademyModuleType = 'rights' | 'panchayat' | 'safety';

export interface LearningModule {
  id: string;
  type: AcademyModuleType;
  title: string;
  icon: IconName;
  readMinutes: number;
  summary: string;
  keyPoints: string[];
  actionTip: string;
}

export interface PortalTutorial {
  id: string;
  platformName: string;
  tagline: string;
  icon: IconName;
  officialUrl: string;
  whatItDoes: string;
  steps: string[];
  safetyReminder: string;
  lastVerifiedDate: string; // YYYY-MM-DD
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyCatalogValidation {
  valid: boolean;
  errors: string[];
  moduleCount: number;
  tutorialCount: number;
  quizCount: number;
}
