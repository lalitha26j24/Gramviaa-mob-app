export interface ReadinessDocumentItem {
  id: string;
  name: string;
  reason: string;
  addedByAnswer?: string;
}

export interface ReadinessQuestionOption {
  id: string;
  label: string;
  extraDocuments?: ReadinessDocumentItem[];
  extraPrerequisites?: string[];
  extraWarnings?: string[];
}

export interface ReadinessQuestion {
  id: string;
  prompt: string;
  options: ReadinessQuestionOption[];
}

export interface DocumentReadinessTemplate {
  id: string;
  serviceName: string;
  category: string;
  responsibleOffice: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  baseDocuments: ReadinessDocumentItem[];
  questions: ReadinessQuestion[];
  basePrerequisites: string[];
  preparationSteps: string[];
  baseWarnings: string[];
}

export interface ReadinessEvaluation {
  scorePercent: number;
  readyCount: number;
  totalCount: number;
  requiredDocuments: ReadinessDocumentItem[];
  readyDocuments: ReadinessDocumentItem[];
  missingDocuments: ReadinessDocumentItem[];
  prerequisites: string[];
  warnings: string[];
  disclaimer: string;
}
