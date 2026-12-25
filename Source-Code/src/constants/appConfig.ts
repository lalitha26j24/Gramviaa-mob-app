export const APP_CONFIG = {
  name: 'Gramvia',
  tagline: 'Your Village. Your Rights. Your Digital Guide.',
  category: 'Government Services / Civic Technology / Digital Governance',
  platform: 'Android Mobile Application',
  initialRegion: 'Tamil Nadu, India',
  futureExpansion: 'All Indian states and Union Territories',
  packageId: 'com.gramvia.app',
  version: '1.0.0',
  phase: 22,
  positioningNotice:
    'Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.',
} as const;

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', locale: 'en-IN' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', locale: 'ta-IN' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', locale: 'hi-IN' },
] as const;

export const CORE_PILLARS = [
  {
    id: 'panchayat-knowledge',
    title: 'Panchayat Knowledge',
    description: 'Understand local governance, village offices, and Gram Sabha meetings.',
    icon: 'business-outline' as const,
  },
  {
    id: 'service-discovery',
    title: 'Government Services',
    description: 'Find the right service, required documents, and official department.',
    icon: 'document-text-outline' as const,
  },
  {
    id: 'schemes-rights',
    title: 'Schemes & Eligibility',
    description: 'Discover verified state and central welfare schemes with official sources.',
    icon: 'ribbon-outline' as const,
  },
  {
    id: 'grievance-guidance',
    title: 'Problem Reporting Guidance',
    description: 'Prepare clear local grievances and follow official submission channels.',
    icon: 'megaphone-outline' as const,
  },
] as const;
