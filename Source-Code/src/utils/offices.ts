import { Linking } from 'react-native';

import { IssueCoordinates } from '@/types';
import { GovernmentOfficeEntry, OfficeCategory, OfficeDirectoryValidation } from '@/types/offices';

const HTTPS_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const ALL_OFFICE_CATEGORIES: OfficeCategory[] = ['panchayat', 'bdo', 'district', 'esevai'];

export const OFFICE_CATEGORY_LABELS: Record<OfficeCategory | 'all', string> = {
  all: 'All Offices',
  panchayat: 'Panchayat',
  bdo: 'BDO Office',
  district: 'District Office',
  esevai: 'e-Sevai Centre',
};

export function validateOfficeDirectory(
  offices: GovernmentOfficeEntry[],
): OfficeDirectoryValidation {
  const errors: string[] = [];
  const seenIds = new Set<string>();
  const categories = new Set<OfficeCategory>();

  for (const office of offices) {
    const tag = office.id || office.name || 'unknown-office';
    if (seenIds.has(office.id)) errors.push(`Duplicate office id: ${office.id}`);
    seenIds.add(office.id);
    categories.add(office.category);

    if (!office.name.trim()) errors.push(`[${tag}] Missing name.`);
    if (!office.address.trim()) errors.push(`[${tag}] Missing address.`);
    if (!office.mapsQuery.trim()) errors.push(`[${tag}] Missing mapsQuery.`);
    if (!HTTPS_PATTERN.test(office.officialPortalUrl)) {
      errors.push(`[${tag}] Invalid officialPortalUrl (${office.officialPortalUrl}).`);
    }
    if (!ISO_DATE_PATTERN.test(office.lastVerifiedDate)) {
      errors.push(`[${tag}] Invalid lastVerifiedDate (${office.lastVerifiedDate}).`);
    }
  }

  for (const cat of ALL_OFFICE_CATEGORIES) {
    if (!categories.has(cat)) {
      errors.push(`Missing required office category: ${cat}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    totalCount: offices.length,
    categoriesCovered: Array.from(categories),
  };
}

export function filterOffices(
  offices: GovernmentOfficeEntry[],
  query: string,
  category: OfficeCategory | 'all',
  districtId: string | 'all',
): GovernmentOfficeEntry[] {
  const normalized = query.trim().toLowerCase();

  return offices.filter((office) => {
    if (category !== 'all' && office.category !== category) return false;
    if (districtId !== 'all' && office.districtId !== districtId && office.districtId !== 'all') {
      return false;
    }
    if (!normalized) return true;

    return (
      office.name.toLowerCase().includes(normalized) ||
      office.districtName.toLowerCase().includes(normalized) ||
      office.localBodyName.toLowerCase().includes(normalized) ||
      office.address.toLowerCase().includes(normalized) ||
      office.servicesHandled.some((s) => s.toLowerCase().includes(normalized))
    );
  });
}

export function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildMapsDirectionsUrl(
  destinationQuery: string,
  origin?: IssueCoordinates,
): string {
  const dest = encodeURIComponent(destinationQuery);
  if (origin) {
    const orig = `${origin.latitude.toFixed(5)},${origin.longitude.toFixed(5)}`;
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(orig)}&destination=${dest}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
}

export function openPhoneDialer(phoneNumber: string): void {
  const clean = phoneNumber.replace(/[^\d+]/g, '');
  if (!clean) return;
  const telUrl = `tel:${clean}`;
  Linking.canOpenURL(telUrl)
    .then((supported) => {
      if (supported) {
        return Linking.openURL(telUrl);
      }
      return undefined;
    })
    .catch(() => {
      // Ignore dialer errors safely in unsupported environments.
    });
}
