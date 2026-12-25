export type LetterType = 'application' | 'complaint';

export interface LetterFieldValues {
  applicantName: string;
  address: string;
  localBody: string;
  date: string;
  subject: string;
  referenceNumber: string;
  details: string;
  notes: string;
}

export interface LetterTemplate {
  id: string;
  type: LetterType;
  label: string;
  defaultAddressee: string;
  defaultSubject: string;
  bodyTemplate: string;
  checklistHint: string[];
}

export interface SavedPreparedLetter {
  id: string;
  templateId: string;
  type: LetterType;
  title: string;
  addressee: string;
  subject: string;
  editedText: string;
  notes: string;
  savedAt: string;
}
