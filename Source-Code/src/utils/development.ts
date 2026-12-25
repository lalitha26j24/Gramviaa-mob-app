import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  DevelopmentCatalogValidation,
  DevelopmentSector,
  GramSabhaNoteItem,
  PublicDevelopmentSource,
} from '@/types/development';

const HTTPS_URL = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const GRAM_SABHA_STORAGE_KEY = 'gramvia_gram_sabha_notes_v1';

export function validateDevelopmentSources(
  sources: PublicDevelopmentSource[],
): DevelopmentCatalogValidation {
  const errors: string[] = [];
  const seen = new Set<string>();
  const sectors = new Set<DevelopmentSector>();

  for (const s of sources) {
    const tag = s.id || s.title || 'unknown';
    if (seen.has(s.id)) errors.push(`Duplicate source id: ${s.id}`);
    seen.add(s.id);
    sectors.add(s.sector);

    if (!s.title.trim()) errors.push(`[${tag}] Missing title.`);
    if (!s.summary.trim()) errors.push(`[${tag}] Missing summary.`);
    if (!s.whatYouCanCheck.length) errors.push(`[${tag}] Missing whatYouCanCheck items.`);
    if (!HTTPS_URL.test(s.officialPortalUrl)) {
      errors.push(`[${tag}] Invalid officialPortalUrl (${s.officialPortalUrl}).`);
    }
    if (!ISO_DATE.test(s.lastVerifiedDate)) {
      errors.push(`[${tag}] Invalid lastVerifiedDate (${s.lastVerifiedDate}).`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    totalCount: sources.length,
    sectorsCovered: Array.from(sectors),
  };
}

export function filterDevelopmentSources(
  sources: PublicDevelopmentSource[],
  query: string,
  sector: DevelopmentSector | 'all',
): PublicDevelopmentSource[] {
  const normalized = query.trim().toLowerCase();
  return sources.filter((src) => {
    if (sector !== 'all' && src.sector !== sector) return false;
    if (!normalized) return true;
    return (
      src.title.toLowerCase().includes(normalized) ||
      src.department.toLowerCase().includes(normalized) ||
      src.summary.toLowerCase().includes(normalized) ||
      src.whatYouCanCheck.some((item) => item.toLowerCase().includes(normalized))
    );
  });
}

export async function loadGramSabhaNotes(): Promise<GramSabhaNoteItem[]> {
  try {
    const raw = await AsyncStorage.getItem(GRAM_SABHA_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GramSabhaNoteItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveGramSabhaNotes(notes: GramSabhaNoteItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(GRAM_SABHA_STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // Ignore storage write errors safely.
  }
}
