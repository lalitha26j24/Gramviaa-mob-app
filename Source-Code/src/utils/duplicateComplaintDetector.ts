import { IssueCategory, IssueDraft } from '@/types';

export interface DuplicateMatchResult {
  draft: IssueDraft;
  similarityScore: number; // 0..100
  reason: string;
}

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'near',
  'with',
  'from',
  'this',
  'that',
  'have',
  'has',
  'not',
  'was',
  'are',
  'our',
  'very',
  'issue',
  'problem',
  'ward',
  'street',
  'road',
]);

function tokenize(text: string): Set<string> {
  const cleaned = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((token) => token.length >= 3 && !STOP_WORDS.has(token));
  return new Set(cleaned);
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const token of a) {
    if (b.has(token)) {
      intersection += 1;
    }
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Private on-device duplicate complaint detector.
 * Compares only against the citizen's OWN local drafts — zero external data transmission.
 */
export function findSimilarLocalDrafts(
  candidate: {
    category: IssueCategory;
    title: string;
    description: string;
    landmark?: string;
  },
  existingDrafts: IssueDraft[],
  thresholdPercent = 35,
): DuplicateMatchResult[] {
  const candidateTokens = tokenize(
    `${candidate.title} ${candidate.description} ${candidate.landmark ?? ''}`,
  );
  if (candidateTokens.size === 0 || existingDrafts.length === 0) {
    return [];
  }

  const matches: DuplicateMatchResult[] = [];
  for (const draft of existingDrafts) {
    const draftTokens = tokenize(`${draft.title} ${draft.description} ${draft.landmark ?? ''}`);
    const overlap = jaccardSimilarity(candidateTokens, draftTokens);
    const sameCategoryBoost = draft.category === candidate.category ? 0.2 : 0;
    const score = Math.min(100, Math.round((overlap + sameCategoryBoost) * 100));

    if (score >= thresholdPercent && overlap > 0) {
      matches.push({
        draft,
        similarityScore: score,
        reason:
          draft.category === candidate.category
            ? 'Same category and similar wording in your local drafts.'
            : 'Similar wording found in another local draft.',
      });
    }
  }

  return matches.sort((a, b) => b.similarityScore - a.similarityScore).slice(0, 2);
}
