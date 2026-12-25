import {
  NEARBY_OFFICE_TYPES,
  VERIFIED_ANNOUNCEMENTS,
  WELFARE_SCHEME_PREVIEWS,
} from '@/data/dashboardData';
import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { INTERACTIVE_GUIDES } from '@/data/interactiveGuides';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { POPULAR_SEARCH_SUGGESTIONS, SYNONYM_GROUPS } from '@/data/searchSynonyms';
import { OFFLINE_FAQ_PROMPTS } from '@/data/services';
import {
  SearchMatchReason,
  SearchSuggestion,
  SmartSearchEntityType,
  SmartSearchIndexEntry,
  SmartSearchOptions,
  SmartSearchResult,
} from '@/types/smartSearch';

export const SMART_SEARCH_TYPE_LABELS: Record<SmartSearchEntityType | 'all', string> = {
  all: 'All',
  service: 'Services',
  scheme: 'Schemes',
  document: 'Documents',
  office: 'Offices',
  guide: 'Guides',
  faq: 'FAQs',
};

const TAMIL_CHAR_REGEX = /[\u0B80-\u0BFF]/;
const DEVANAGARI_CHAR_REGEX = /[\u0900-\u097F]/;
const INDIC_CHAR_REGEX = /[\u0900-\u097F\u0B80-\u0BFF]/;

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,?!:;'"()[\]{}/\\|–—•]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  const cleaned = normalizeSearchText(text);
  if (!cleaned) return [];
  return cleaned.split(' ').filter((token) => token.length >= 2);
}

/**
 * Computes Levenshtein edit distance for lightweight typo tolerance.
 */
export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j += 1) {
    prev[j] = j;
  }

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) {
      prev[j] = curr[j];
    }
  }

  return prev[b.length];
}

function isFuzzyTokenMatch(queryToken: string, candidateToken: string): boolean {
  if (queryToken.length < 4 || candidateToken.length < 4) return false;
  if (INDIC_CHAR_REGEX.test(queryToken) || INDIC_CHAR_REGEX.test(candidateToken)) return false;
  const maxDist = queryToken.length >= 6 ? 2 : 1;
  if (Math.abs(queryToken.length - candidateToken.length) > maxDist) return false;
  return levenshteinDistance(queryToken, candidateToken) <= maxDist;
}

function expandWithSynonyms(normalizedQuery: string): {
  expandedPhrases: string[];
  usedSynonym: boolean;
} {
  const expanded = new Set<string>();
  let usedSynonym = false;

  for (const group of SYNONYM_GROUPS) {
    const normalizedGroup = group.map(normalizeSearchText);
    const matched = normalizedGroup.some(
      (term) =>
        normalizedQuery.includes(term) ||
        term.includes(normalizedQuery) ||
        tokenize(normalizedQuery).some((qt) =>
          tokenize(term).some((tt) => isFuzzyTokenMatch(qt, tt)),
        ),
    );
    if (matched) {
      usedSynonym = true;
      for (const term of normalizedGroup) {
        expanded.add(term);
      }
    }
  }

  return {
    expandedPhrases: Array.from(expanded),
    usedSynonym,
  };
}

let cachedIndex: SmartSearchIndexEntry[] | null = null;

export function buildSmartSearchIndex(): SmartSearchIndexEntry[] {
  if (cachedIndex) {
    return cachedIndex;
  }

  const entries: SmartSearchIndexEntry[] = [];
  const docSeen = new Set<string>();

  // 1. Government Services
  for (const service of GOVERNMENT_SERVICES_CATALOG) {
    entries.push({
      id: `srv-${service.id}`,
      title: service.name,
      subtitle: service.responsibleAuthority,
      entityType: 'service',
      keywords: [
        service.name,
        service.overview,
        service.eligibility,
        service.responsibleAuthority,
        service.category.replace('_', ' '),
        ...service.documents,
      ],
      route: '/services',
    });

    // 2. Documents extracted from service checklists
    for (const doc of service.documents) {
      const key = normalizeSearchText(doc);
      if (docSeen.has(key)) continue;
      docSeen.add(key);
      entries.push({
        id: `doc-${service.id}-${entries.length}`,
        title: doc,
        subtitle: `Document for ${service.name}`,
        entityType: 'document',
        keywords: [doc, service.name, service.responsibleAuthority],
        route: '/services',
      });
    }

    // 3. FAQs inside services
    for (const faq of service.faqs) {
      entries.push({
        id: `sfaq-${service.id}-${entries.length}`,
        title: faq.question,
        subtitle: `${service.name} FAQ`,
        entityType: 'faq',
        keywords: [faq.question, faq.answer, service.name],
        route: '/services',
      });
    }
  }

  // 4. Schemes
  for (const scheme of WELFARE_SCHEME_PREVIEWS) {
    entries.push({
      id: `scheme-${scheme.id}`,
      title: scheme.title,
      subtitle: scheme.department,
      entityType: 'scheme',
      keywords: [scheme.title, scheme.department, scheme.summary, scheme.eligibilityNote, 'scheme'],
      route: '/services',
    });
  }

  // 5. Offices
  for (const office of NEARBY_OFFICE_TYPES) {
    entries.push({
      id: `office-${office.id}`,
      title: office.name,
      subtitle: office.jurisdictionLevel,
      entityType: 'office',
      keywords: [office.name, office.handles, office.jurisdictionLevel, 'office'],
      route: '/services',
    });
  }

  // 6. Guides (Interactive Guides + Panchayat Knowledge DB)
  for (const guide of INTERACTIVE_GUIDES) {
    entries.push({
      id: `iguide-${guide.id}`,
      title: guide.title,
      subtitle: `Interactive Guide • ${guide.category}`,
      entityType: 'guide',
      keywords: [
        guide.title,
        guide.inSimpleWords,
        guide.whereToApply,
        ...guide.requiredDocuments,
        'guide',
      ],
      route: '/services',
      guideId: guide.id,
    });
  }

  for (const entry of PANCHAYAT_KNOWLEDGE_BASE) {
    entries.push({
      id: `kguide-${entry.id}`,
      title: entry.topicName,
      subtitle: `Panchayat Guide • ${entry.responsibleOffice}`,
      entityType: 'guide',
      keywords: [
        entry.topicName,
        entry.simpleExplanation,
        entry.responsibleOffice,
        ...entry.requiredDocuments,
        'guide',
      ],
      route: '/services',
    });
  }

  // 7. Offline Assistant FAQs
  for (const faq of OFFLINE_FAQ_PROMPTS) {
    entries.push({
      id: `faq-${faq.id}`,
      title: faq.question,
      subtitle: 'Offline Assistant FAQ',
      entityType: 'faq',
      keywords: [faq.question, faq.answer, 'faq'],
      route: '/assistant',
    });
  }

  // Also include verified announcements searchable under notices/guides
  for (const ann of VERIFIED_ANNOUNCEMENTS) {
    entries.push({
      id: `ann-${ann.id}`,
      title: ann.title,
      subtitle: `Notice • ${ann.sourceName}`,
      entityType: 'guide',
      keywords: [ann.title, ann.summary, ann.category],
      route: '/services',
    });
  }

  cachedIndex = entries;
  return entries;
}

export function runSmartSearch(
  rawQuery: string,
  options?: SmartSearchOptions,
): SmartSearchResult[] {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return [];

  const filterType = options?.filterType ?? 'all';
  const limit = options?.limit ?? 12;
  const isIndicQuery = INDIC_CHAR_REGEX.test(normalizedQuery);
  const queryTokens = tokenize(normalizedQuery);
  const { expandedPhrases, usedSynonym } = expandWithSynonyms(normalizedQuery);

  const index = buildSmartSearchIndex();
  const scored: SmartSearchResult[] = [];

  for (const item of index) {
    if (filterType !== 'all' && item.entityType !== filterType) {
      continue;
    }

    const titleNorm = normalizeSearchText(item.title);
    const haystack = normalizeSearchText([item.title, item.subtitle, ...item.keywords].join(' '));
    const haystackTokens = tokenize(haystack);

    let score = 0;
    let matchedVia: SearchMatchReason = 'exact';

    if (titleNorm.includes(normalizedQuery)) {
      score += 100;
      matchedVia = isIndicQuery ? 'tamil' : 'exact';
    } else if (haystack.includes(normalizedQuery)) {
      score += 65;
      matchedVia = isIndicQuery ? 'tamil' : 'exact';
    }

    // Synonym phrase matching (English <-> Tamil <-> Hindi <-> colloquial)
    if (score === 0 && usedSynonym) {
      for (const phrase of expandedPhrases) {
        if (titleNorm.includes(phrase)) {
          score += 78;
          matchedVia = isIndicQuery ? 'tamil' : 'synonym';
          break;
        }
        if (haystack.includes(phrase)) {
          score += 52;
          matchedVia = isIndicQuery ? 'tamil' : 'synonym';
          break;
        }
      }
    }

    // Token-level exact / fuzzy typo matching
    if (queryTokens.length > 0) {
      let tokenHits = 0;
      let fuzzyHits = 0;
      for (const qt of queryTokens) {
        if (haystack.includes(qt)) {
          tokenHits += 1;
        } else if (haystackTokens.some((ht) => isFuzzyTokenMatch(qt, ht))) {
          fuzzyHits += 1;
        }
      }

      if (tokenHits > 0) {
        score += tokenHits * 18;
      }
      if (fuzzyHits > 0) {
        score += fuzzyHits * 14;
        if (matchedVia !== 'tamil' && score < 65) {
          matchedVia = 'typo';
        }
      }
    }

    if (score > 0) {
      scored.push({
        id: item.id,
        title: item.title,
        subtitle: item.subtitle,
        entityType: item.entityType,
        typeLabel: SMART_SEARCH_TYPE_LABELS[item.entityType],
        route: item.route,
        guideId: item.guideId,
        score,
        matchedVia,
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

export function getSearchSuggestions(
  rawQuery: string,
  preferredLanguage: 'en' | 'ta' | 'hi' = 'en',
): SearchSuggestion[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) {
    return [...POPULAR_SEARCH_SUGGESTIONS].sort((a, b) => {
      if (a.language === preferredLanguage && b.language !== preferredLanguage) return -1;
      if (b.language === preferredLanguage && a.language !== preferredLanguage) return 1;
      return 0;
    });
  }

  const matched = POPULAR_SEARCH_SUGGESTIONS.filter(
    (s) =>
      normalizeSearchText(s.label).includes(normalized) ||
      normalizeSearchText(s.query).includes(normalized),
  );

  if (matched.length > 0) return matched;

  const topResults = runSmartSearch(rawQuery, { limit: 4 });
  return topResults.map((r) => ({
    id: `auto-${r.id}`,
    label: r.title,
    query: r.title,
    language: TAMIL_CHAR_REGEX.test(r.title)
      ? 'ta'
      : DEVANAGARI_CHAR_REGEX.test(r.title)
        ? 'hi'
        : 'en',
  }));
}
