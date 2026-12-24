import { InformationSourceType } from '@/types';

/**
 * Formats a concise human-readable label differentiating official government
 * information from general citizen guidance.
 */
export function getSourceTypeLabel(sourceType: InformationSourceType): string {
  return sourceType === 'official' ? 'Official Source' : 'General Guidance';
}

/**
 * Normalizes display strings by collapsing excess whitespace.
 */
export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}
