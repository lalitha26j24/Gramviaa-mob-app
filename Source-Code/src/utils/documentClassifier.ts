import {
  ClassificationResult,
  ScannedDocumentCategory,
  ScannedDocumentRecord,
  SensitiveDataWarning,
} from '@/types/documentScanner';

export const SCANNED_CATEGORY_LABELS: Record<ScannedDocumentCategory | 'all', string> = {
  all: 'All Documents',
  property_tax: 'Property Tax Receipt',
  land_record: 'Land Record (Patta / EC)',
  certificate: 'Certificate',
  utility_bill: 'Utility Bill (Water / EB)',
  application_letter: 'Application / Letter',
  family_card: 'Family / Ration Card Note',
  other: 'Other Document',
};

const CATEGORY_KEYWORDS: {
  category: ScannedDocumentCategory;
  keywords: string[];
}[] = [
  {
    category: 'property_tax',
    keywords: ['property tax', 'house tax', 'assessment', 'veetu vari', 'receipt', 'tax paid'],
  },
  {
    category: 'land_record',
    keywords: ['patta', 'chitta', 'ec', 'encumbrance', 'survey', 'sale deed', 'adangal', 'sro'],
  },
  {
    category: 'certificate',
    keywords: [
      'community certificate',
      'income certificate',
      'birth certificate',
      'death certificate',
      'legal heir',
      'first graduate',
      'certificate',
      'esevai',
      'e-sevai',
    ],
  },
  {
    category: 'utility_bill',
    keywords: ['electricity', 'eb bill', 'tangedco', 'tnpdcl', 'water', 'consumer', 'meter'],
  },
  {
    category: 'application_letter',
    keywords: [
      'respected sir',
      'application',
      'complaint',
      'gram sabha',
      'petition',
      'subject:',
      'yours faithfully',
    ],
  },
  {
    category: 'family_card',
    keywords: ['family card', 'ration card', 'smart card', 'kudumba attai'],
  },
];

export function classifyDocumentText(title: string, extractedText: string): ClassificationResult {
  const haystack = `${title} ${extractedText}`.toLowerCase();

  let bestCategory: ScannedDocumentCategory = 'other';
  let bestMatches: string[] = [];

  for (const rule of CATEGORY_KEYWORDS) {
    const matched = rule.keywords.filter((kw) => haystack.includes(kw));
    if (matched.length > bestMatches.length) {
      bestMatches = matched;
      bestCategory = rule.category;
    }
  }

  const confidence: ClassificationResult['confidence'] =
    bestMatches.length >= 2 ? 'high' : bestMatches.length === 1 ? 'medium' : 'low';

  return {
    category: bestCategory,
    categoryLabel: SCANNED_CATEGORY_LABELS[bestCategory],
    confidence,
    matchedKeywords: bestMatches,
  };
}

export function detectSensitiveData(text: string): SensitiveDataWarning {
  const reasons: string[] = [];
  const lower = text.toLowerCase();

  if (
    /\b\d{4}\s?\d{4}\s?\d{4}\b/.test(text) ||
    lower.includes('aadhaar') ||
    lower.includes('aadhar')
  ) {
    reasons.push('Possible Aadhaar number or reference detected.');
  }
  if (/\botp\b/.test(lower) || lower.includes('one time password')) {
    reasons.push('OTP reference detected — never store OTP codes.');
  }
  if (/\bcvv\b/.test(lower) || /\bpin\b/.test(lower) || lower.includes('ifsc')) {
    reasons.push(
      'Possible banking/card credential detected — do not store sensitive bank details.',
    );
  }

  return {
    detected: reasons.length > 0,
    reasons,
  };
}

export function filterAndSortDocuments(
  docs: ScannedDocumentRecord[],
  query: string,
  category: ScannedDocumentCategory | 'all',
  sortBy: 'newest' | 'oldest' | 'title',
): ScannedDocumentRecord[] {
  const normalized = query.trim().toLowerCase();

  const filtered = docs.filter((doc) => {
    if (category !== 'all' && doc.category !== category) return false;
    if (!normalized) return true;
    return (
      doc.title.toLowerCase().includes(normalized) ||
      doc.extractedText.toLowerCase().includes(normalized) ||
      doc.notes.toLowerCase().includes(normalized) ||
      doc.tags.some((t) => t.toLowerCase().includes(normalized))
    );
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === 'oldest') {
      return a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id);
    }
    return b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id);
  });
}
