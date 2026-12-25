import {
  CitizenProfileTag,
  GovernmentScheme,
  SchemeCatalogValidation,
  SchemeCategory,
  SchemeGovernmentLevel,
  SchemeMatchResult,
} from '@/types/schemes';

const HTTPS_URL = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const SCHEME_LEVEL_LABELS: Record<SchemeGovernmentLevel | 'all', string> = {
  all: 'All Schemes',
  tamil_nadu: 'Tamil Nadu',
  central: 'Central Govt.',
};

export const SCHEME_CATEGORY_LABELS: Record<SchemeCategory | 'all', string> = {
  all: 'All Categories',
  agriculture: 'Agriculture',
  employment: 'Employment',
  education: 'Education',
  housing: 'Housing',
  health: 'Health',
  women_family: 'Women & Family',
  social_security: 'Social Security',
};

export const CITIZEN_TAG_OPTIONS: { tag: CitizenProfileTag; label: string }[] = [
  { tag: 'rural', label: 'Rural Resident' },
  { tag: 'farmer', label: 'Farmer' },
  { tag: 'student', label: 'Student' },
  { tag: 'woman', label: 'Woman' },
  { tag: 'senior', label: 'Senior Citizen' },
  { tag: 'worker', label: 'Manual Worker' },
  { tag: 'family', label: 'Household / Family' },
  { tag: 'disability', label: 'Differently Abled' },
];

export function validateSchemeCatalog(schemes: GovernmentScheme[]): SchemeCatalogValidation {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  let centralCount = 0;
  let tamilNaduCount = 0;

  for (const s of schemes) {
    const label = s.id || s.name || 'unknown-scheme';
    if (seenIds.has(s.id)) errors.push(`Duplicate scheme id: ${s.id}`);
    seenIds.add(s.id);

    if (s.level === 'central') centralCount += 1;
    if (s.level === 'tamil_nadu') tamilNaduCount += 1;

    if (!s.name.trim()) errors.push(`[${label}] Missing name.`);
    if (!s.summary.trim()) errors.push(`[${label}] Missing summary.`);
    if (!s.benefits.length) errors.push(`[${label}] Must list at least one benefit.`);
    if (!s.eligibilityCriteria.length) errors.push(`[${label}] Must list eligibility criteria.`);
    if (!s.requiredDocuments.length) errors.push(`[${label}] Must list required documents.`);
    if (!HTTPS_URL.test(s.officialApplicationUrl)) {
      errors.push(`[${label}] Official URL must use https:// (${s.officialApplicationUrl}).`);
    }
    if (!ISO_DATE.test(s.lastVerifiedDate)) {
      errors.push(`[${label}] Invalid lastVerifiedDate (${s.lastVerifiedDate}).`);
    }
  }

  if (centralCount === 0) errors.push('Must include at least one Central scheme.');
  if (tamilNaduCount === 0) errors.push('Must include at least one Tamil Nadu scheme.');

  return {
    valid: errors.length === 0,
    errors,
    totalCount: schemes.length,
    centralCount,
    tamilNaduCount,
  };
}

export function filterSchemes(
  schemes: GovernmentScheme[],
  query: string,
  level: SchemeGovernmentLevel | 'all',
  category: SchemeCategory | 'all',
): GovernmentScheme[] {
  const normalized = query.trim().toLowerCase();
  return schemes.filter((s) => {
    if (level !== 'all' && s.level !== level) return false;
    if (category !== 'all' && s.category !== category) return false;
    if (!normalized) return true;
    return (
      s.name.toLowerCase().includes(normalized) ||
      s.department.toLowerCase().includes(normalized) ||
      s.summary.toLowerCase().includes(normalized) ||
      s.benefits.some((b) => b.toLowerCase().includes(normalized)) ||
      s.requiredDocuments.some((d) => d.toLowerCase().includes(normalized))
    );
  });
}

export function suggestSchemesForProfile(
  schemes: GovernmentScheme[],
  selectedTags: CitizenProfileTag[],
): SchemeMatchResult[] {
  if (selectedTags.length === 0) {
    return [];
  }

  const tagLabelMap = new Map(CITIZEN_TAG_OPTIONS.map((o) => [o.tag, o.label]));
  const matches: SchemeMatchResult[] = [];

  for (const scheme of schemes) {
    const matchedTags = scheme.eligibilityTags.filter((tag) => selectedTags.includes(tag));
    if (matchedTags.length === 0) continue;

    const labels = matchedTags.map((tag) => tagLabelMap.get(tag) ?? tag).join(', ');
    matches.push({
      scheme,
      matchedTags,
      matchCount: matchedTags.length,
      suggestionReason: `Suggested because you selected: ${labels}.`,
    });
  }

  return matches.sort(
    (a, b) => b.matchCount - a.matchCount || a.scheme.name.localeCompare(b.scheme.name),
  );
}
