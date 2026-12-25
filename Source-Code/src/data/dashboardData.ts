import {
  ChecklistItem,
  CitizenAwarenessTip,
  DevelopmentHighlight,
  GovernmentOfficeRef,
  VerifiedAnnouncement,
  WelfareSchemePreview,
} from '@/types/dashboard';

const VERIFIED_DATE = '2026-12-24';

export const FREQUENT_SERVICE_IDS = [
  'gram-sabha-participation',
  'birth-death-registration',
  'property-tax',
  'drinking-water-connection',
  'panchayat-complaints',
  'local-certificates-permissions',
] as const;

export const DEFAULT_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'chk-photo',
    label: 'Recent passport-size photograph',
    note: 'Commonly requested for certificates and local applications.',
    checked: false,
  },
  {
    id: 'chk-address',
    label: 'Accepted address proof copy',
    note: 'Carry a clear copy accepted by the issuing office or e-Sevai.',
    checked: false,
  },
  {
    id: 'chk-ration',
    label: 'Smart Family Card (if required)',
    note: 'Needed for certain welfare schemes and income verification.',
    checked: false,
  },
  {
    id: 'chk-receipt',
    label: 'Previous receipt / acknowledgment number',
    note: 'Helpful for renewals, property tax, and delayed follow-ups.',
    checked: false,
  },
];

export const WELFARE_SCHEME_PREVIEWS: WelfareSchemePreview[] = [
  {
    id: 'scheme-mgnrega',
    title: 'MGNREGA Rural Employment',
    department: 'Rural Development & Panchayat Raj',
    summary:
      'Wage employment guarantee framework for eligible rural households seeking unskilled manual work.',
    eligibilityNote:
      'Confirm current household rules & Job Card process at your Village Panchayat.',
    officialPortalLabel: 'MGNREGA Official Portal',
    officialPortalUrl: 'https://nrega.nic.in/',
    sourceType: 'official',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'scheme-tn-welfare',
    title: 'Tamil Nadu State Welfare Schemes',
    department: 'Government of Tamil Nadu',
    summary:
      'Official directory covering family support, education, health, and social security schemes across Tamil Nadu.',
    eligibilityNote:
      'Eligibility, amounts, and deadlines vary — verify directly on official portal.',
    officialPortalLabel: 'Tamil Nadu Government Portal',
    officialPortalUrl: 'https://www.tn.gov.in/',
    sourceType: 'official',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'scheme-esevai-certs',
    title: 'e-Sevai Enabled Certificates & Aid',
    department: 'TNeGA / Revenue Department',
    summary:
      'Apply for income, community, nativity, and related certificates needed to access welfare schemes.',
    eligibilityNote: 'Check required supporting proofs before visiting an e-Sevai centre.',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    sourceType: 'official',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'scheme-rdpr',
    title: 'Village Housing & Sanitation Programmes',
    department: 'TN Rural Development (RD&PR)',
    summary:
      'Rural housing, water supply, and sanitation programmes administered through Panchayat Unions and Village Panchayats.',
    eligibilityNote:
      'Selection lists follow official government orders — confirm at your BDO office.',
    officialPortalLabel: 'TN RD&PR Portal',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    sourceType: 'official',
    lastVerifiedDate: VERIFIED_DATE,
  },
];

export const NEARBY_OFFICE_TYPES: GovernmentOfficeRef[] = [
  {
    id: 'office-panchayat',
    name: 'Village Panchayat Office',
    handles: 'Gram Sabha, streetlights, local water taps, sanitation, village roads, house tax.',
    jurisdictionLevel: 'Village Level',
    icon: 'home-outline',
    hoursNote: 'Verify local office timings directly before visiting.',
    officialPortalLabel: 'TN RD&PR Directory',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'office-bdo',
    name: 'Block Development Office (BDO)',
    handles: 'Panchayat Union works, MGNREGA supervision, rural schemes, inter-village issues.',
    jurisdictionLevel: 'Block / Union Level',
    icon: 'business-outline',
    hoursNote: 'Confirm public grievance day timings locally.',
    officialPortalLabel: 'TN RD&PR Portal',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'office-esevai',
    name: 'Tamil Nadu e-Sevai Centre',
    handles:
      'Community, income, nativity, first graduate, and online citizen service applications.',
    jurisdictionLevel: 'Local Service Point',
    icon: 'desktop-outline',
    hoursNote: 'Check centre timings and carry clear document copies.',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'office-taluk',
    name: 'Taluk Office / VAO Office',
    handles: 'Revenue certificates, land records guidance, and official citizen verifications.',
    jurisdictionLevel: 'Taluk / Revenue Village',
    icon: 'document-text-outline',
    hoursNote: 'Verify working days and jurisdiction with the local office.',
    officialPortalLabel: 'Tamil Nadu Govt. Portal',
    officialPortalUrl: 'https://www.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'office-grievance',
    name: 'District / State Grievance Channel',
    handles: 'Escalation for unresolved civic issues and delayed public services.',
    jurisdictionLevel: 'District / State Level',
    icon: 'megaphone-outline',
    hoursNote: 'Always retain your official complaint/ticket number.',
    officialPortalLabel: 'TN CM Helpline Portal',
    officialPortalUrl: 'https://cmhelpline.tnega.org/',
    lastVerifiedDate: VERIFIED_DATE,
  },
];

export const VERIFIED_ANNOUNCEMENTS: VerifiedAnnouncement[] = [
  {
    id: 'ann-gram-sabha',
    title: 'Participate in Your Local Gram Sabha',
    summary:
      'Watch local Panchayat notice boards and ward announcements for upcoming Gram Sabha meeting dates to raise water, road, and sanitation priorities.',
    category: 'Civic Notice',
    sourceName: 'TN Rural Development & Panchayat Raj',
    sourceUrl: 'https://www.tnrd.tn.gov.in/',
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'ann-egramswaraj',
    title: 'Check Public Village Works Online',
    summary:
      'Citizens can review publicly disclosed Panchayat plans and work information on the official eGramSwaraj portal.',
    category: 'Transparency',
    sourceName: 'eGramSwaraj (Ministry of Panchayati Raj)',
    sourceUrl: 'https://egramswaraj.gov.in/',
    sourceType: 'official',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'ann-safety',
    title: 'Protect Your OTP & Banking Privacy',
    summary:
      'Official portals and Gramvia will never ask you to share private OTPs or banking passwords over phone calls or chat messages.',
    category: 'Citizen Safety',
    sourceName: 'Gramvia Citizen Safety Guidance',
    sourceUrl: 'https://www.tn.gov.in/',
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
];

export const VILLAGE_DEVELOPMENT_HIGHLIGHTS: DevelopmentHighlight[] = [
  {
    id: 'dev-gpdp',
    title: 'Gram Panchayat Development Plan (GPDP)',
    focusArea: 'Annual Planning',
    summary:
      'Explore how citizens help shape annual village priorities across water, health, education, and roads through the People’s Plan Campaign.',
    portalLabel: 'GPDP Official Portal',
    portalUrl: 'https://gpdp.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'dev-works',
    title: 'Public Works & Asset Visibility',
    focusArea: 'Village Infrastructure',
    summary:
      'Verify publicly listed Panchayat works, plans, and progress disclosures directly on eGramSwaraj — no unverified third-party claims.',
    portalLabel: 'eGramSwaraj Portal',
    portalUrl: 'https://egramswaraj.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'dev-sanitation',
    title: 'Clean Water & Sanitation Priorities',
    focusArea: 'Basic Services',
    summary:
      'Review Tamil Nadu rural development guidance on drinking water connections, waste segregation, and drainage upkeep.',
    portalLabel: 'TN RD&PR Portal',
    portalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
];

export const CITIZEN_AWARENESS_TIPS: CitizenAwarenessTip[] = [
  {
    id: 'tip-receipt',
    title: 'Always Collect an Official Receipt',
    message:
      'Whenever you pay property tax or any notified fee, insist on a numbered official receipt or digital acknowledgment.',
    icon: 'receipt-outline',
  },
  {
    id: 'tip-spelling',
    title: 'Double-Check Name Spelling',
    message:
      'Ensure your name and initials match across certificates before submitting applications to avoid delays and re-visits.',
    icon: 'checkmark-done-outline',
  },
  {
    id: 'tip-otp',
    title: 'Never Share OTPs or Passwords',
    message:
      'Gramvia does not store Aadhaar numbers, OTPs, or bank credentials. Never read out OTP codes to unknown callers.',
    icon: 'shield-checkmark-outline',
  },
  {
    id: 'tip-minutes',
    title: 'Put Requests in Writing at Gram Sabha',
    message:
      'Bring a short written note on street water, road, or lighting issues so it can be clearly recorded in meeting minutes.',
    icon: 'create-outline',
  },
];
