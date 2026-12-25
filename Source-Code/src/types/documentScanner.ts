export type ScannedDocumentCategory =
  | 'property_tax'
  | 'land_record'
  | 'certificate'
  | 'utility_bill'
  | 'application_letter'
  | 'family_card'
  | 'other';

export interface ClassificationResult {
  category: ScannedDocumentCategory;
  categoryLabel: string;
  confidence: 'high' | 'medium' | 'low';
  matchedKeywords: string[];
}

export interface SensitiveDataWarning {
  detected: boolean;
  reasons: string[];
}

export interface OcrExtractionResult {
  engine: 'manual_assisted' | 'external_pending';
  text: string;
  statusMessage: string;
}

export interface ScannedDocumentRecord {
  id: string;
  title: string;
  category: ScannedDocumentCategory;
  imageUri?: string;
  extractedText: string;
  notes: string;
  tags: string[];
  createdAt: string; // YYYY-MM-DD
  storageProtection: 'secure_key_indexed' | 'local_app_storage';
}
