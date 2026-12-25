import {
  GovernmentServiceItem,
  ServiceCategory,
  ServicesCatalogValidation,
  SmartServiceJourney,
} from '@/types/servicesExplorer';

const HTTPS_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const ALL_SERVICE_CATEGORIES: ServiceCategory[] = [
  'certificates',
  'revenue',
  'agriculture',
  'education',
  'employment',
  'housing',
  'health_welfare',
  'local_panchayat',
  'utilities',
  'permissions_registration',
];

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory | 'all', string> = {
  all: 'All Categories',
  certificates: 'Certificates',
  revenue: 'Revenue Services',
  agriculture: 'Agriculture',
  education: 'Education',
  employment: 'Employment',
  housing: 'Housing',
  health_welfare: 'Health & Welfare',
  local_panchayat: 'Local Panchayat',
  utilities: 'Utilities',
  permissions_registration: 'Permissions & Reg.',
};

export function validateServicesCatalog(
  services: GovernmentServiceItem[],
): ServicesCatalogValidation {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const categoriesSet = new Set<ServiceCategory>();

  for (const s of services) {
    const tag = s.id || s.name || 'unknown-service';
    if (seenIds.has(s.id)) errors.push(`Duplicate service id: ${s.id}`);
    seenIds.add(s.id);
    categoriesSet.add(s.category);

    if (!s.name.trim()) errors.push(`[${tag}] Missing name.`);
    if (!s.overview.trim()) errors.push(`[${tag}] Missing overview.`);
    if (!s.eligibility.trim()) errors.push(`[${tag}] Missing eligibility.`);
    if (!s.documents.length) errors.push(`[${tag}] Must list required documents.`);
    if (!s.stepByStepProcedure.length) errors.push(`[${tag}] Must list step-by-step procedure.`);
    if (!s.responsibleAuthority.trim()) errors.push(`[${tag}] Missing responsibleAuthority.`);
    if (!HTTPS_PATTERN.test(s.officialApplicationUrl)) {
      errors.push(`[${tag}] Invalid officialApplicationUrl (${s.officialApplicationUrl}).`);
    }
    if (!s.feesAndTimelines.feesNote.trim()) errors.push(`[${tag}] Missing feesNote.`);
    if (!s.feesAndTimelines.timelinesNote.trim()) errors.push(`[${tag}] Missing timelinesNote.`);
    if (!s.faqs.length) errors.push(`[${tag}] Must include at least one FAQ.`);
    if (!ISO_DATE_PATTERN.test(s.lastVerifiedDate)) {
      errors.push(`[${tag}] Invalid lastVerifiedDate (${s.lastVerifiedDate}).`);
    }
  }

  for (const requiredCat of ALL_SERVICE_CATEGORIES) {
    if (!categoriesSet.has(requiredCat)) {
      errors.push(`Missing required category: ${requiredCat}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    totalCount: services.length,
    categoriesCovered: Array.from(categoriesSet),
  };
}

export function filterGovernmentServices(
  services: GovernmentServiceItem[],
  query: string,
  category: ServiceCategory | 'all',
): GovernmentServiceItem[] {
  const normalized = query.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCat = category === 'all' || service.category === category;
    if (!matchesCat) return false;
    if (!normalized) return true;
    return (
      service.name.toLowerCase().includes(normalized) ||
      service.overview.toLowerCase().includes(normalized) ||
      service.responsibleAuthority.toLowerCase().includes(normalized) ||
      service.documents.some((doc) => doc.toLowerCase().includes(normalized))
    );
  });
}

export function resolveJourneyOutcome(
  journey: SmartServiceJourney,
  answers: Record<string, string>,
): { checklist: string[]; notes: string[] } {
  const checklistSet = new Set<string>(journey.baseChecklist);
  const notes: string[] = [];

  for (const q of journey.questions) {
    const chosenId = answers[q.id];
    const opt = q.options.find((o) => o.id === chosenId);
    if (!opt) continue;
    for (const doc of opt.extraDocuments ?? []) {
      checklistSet.add(doc);
    }
    if (opt.additionalNote) {
      notes.push(opt.additionalNote);
    }
  }

  return {
    checklist: Array.from(checklistSet),
    notes,
  };
}
