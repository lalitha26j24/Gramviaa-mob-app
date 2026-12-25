import {
  NEARBY_OFFICE_TYPES,
  VERIFIED_ANNOUNCEMENTS,
  WELFARE_SCHEME_PREVIEWS,
} from '@/data/dashboardData';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { OFFLINE_FAQ_PROMPTS } from '@/data/services';
import { SearchResultType, UniversalSearchResult } from '@/types/dashboard';

export const SEARCH_TYPE_LABELS: Record<SearchResultType, string> = {
  guide: 'Guide',
  scheme: 'Scheme',
  office: 'Office',
  announcement: 'Notice',
  faq: 'FAQ',
};

export function runUniversalSearch(query: string, limit = 8): UniversalSearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const results: UniversalSearchResult[] = [];

  for (const guide of PANCHAYAT_KNOWLEDGE_BASE) {
    const hay = [
      guide.topicName,
      guide.simpleExplanation,
      guide.responsibleOffice,
      ...guide.requiredDocuments,
    ]
      .join(' ')
      .toLowerCase();
    if (hay.includes(normalized)) {
      results.push({
        id: `guide-${guide.id}`,
        title: guide.topicName,
        subtitle: guide.responsibleOffice,
        type: 'guide',
        typeLabel: SEARCH_TYPE_LABELS.guide,
        route: '/services',
        queryHint: guide.topicName,
      });
    }
  }

  for (const scheme of WELFARE_SCHEME_PREVIEWS) {
    const hay = [scheme.title, scheme.department, scheme.summary].join(' ').toLowerCase();
    if (hay.includes(normalized)) {
      results.push({
        id: `scheme-${scheme.id}`,
        title: scheme.title,
        subtitle: scheme.department,
        type: 'scheme',
        typeLabel: SEARCH_TYPE_LABELS.scheme,
        route: '/services',
        queryHint: 'welfare',
      });
    }
  }

  for (const office of NEARBY_OFFICE_TYPES) {
    const hay = [office.name, office.handles, office.jurisdictionLevel].join(' ').toLowerCase();
    if (hay.includes(normalized)) {
      results.push({
        id: `office-${office.id}`,
        title: office.name,
        subtitle: office.jurisdictionLevel,
        type: 'office',
        typeLabel: SEARCH_TYPE_LABELS.office,
        route: '/services',
      });
    }
  }

  for (const ann of VERIFIED_ANNOUNCEMENTS) {
    const hay = [ann.title, ann.summary, ann.category].join(' ').toLowerCase();
    if (hay.includes(normalized)) {
      results.push({
        id: `ann-${ann.id}`,
        title: ann.title,
        subtitle: ann.sourceName,
        type: 'announcement',
        typeLabel: SEARCH_TYPE_LABELS.announcement,
        route: '/services',
      });
    }
  }

  for (const faq of OFFLINE_FAQ_PROMPTS) {
    const hay = [faq.question, faq.answer].join(' ').toLowerCase();
    if (hay.includes(normalized)) {
      results.push({
        id: `faq-${faq.id}`,
        title: faq.question,
        subtitle: 'Offline Assistant FAQ',
        type: 'faq',
        typeLabel: SEARCH_TYPE_LABELS.faq,
        route: '/assistant',
      });
    }
  }

  return results.slice(0, limit);
}
