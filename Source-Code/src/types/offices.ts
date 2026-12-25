export type OfficeCategory = 'panchayat' | 'bdo' | 'district' | 'esevai';

export interface GovernmentOfficeEntry {
  id: string;
  name: string;
  category: OfficeCategory;
  districtId: string;
  districtName: string;
  localBodyName: string;
  address: string;
  addressVerified: boolean;
  contactNote: string;
  phoneNumber?: string; // Only populated when officially verified (e.g., 1100)
  timingsNote: string;
  servicesHandled: string[];
  mapsQuery: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  sourceLabel: string;
}

export interface OfficeDirectoryValidation {
  valid: boolean;
  errors: string[];
  totalCount: number;
  categoriesCovered: OfficeCategory[];
}
