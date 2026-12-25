import { DevelopmentSector, PublicDevelopmentSource } from '@/types/development';

const VERIFIED_DATE = '2026-12-25';

export const DEVELOPMENT_SECTOR_LABELS: Record<DevelopmentSector | 'all', string> = {
  all: 'All Sectors',
  gpdp: 'GPDP / Plans',
  roads_infra: 'Roads & Assets',
  water_sanitation: 'Water & Sanitation',
  rural_employment: 'MGNREGA Works',
  housing_amenities: 'Housing & Amenities',
};

export const GRAM_SABHA_TOPICS = [
  'Drinking Water',
  'Roads & Culverts',
  'Streetlights',
  'Drainage & Garbage',
  'MGNREGA Works',
  'Village Budget & GPDP',
  'Welfare Beneficiary Lists',
  'School / Anganwadi',
] as const;

export const GRAM_SABHA_AWARENESS_POINTS = [
  'Who can participate: Every adult registered on the Village Panchayat electoral roll is a Gram Sabha member.',
  'How to check meeting date & venue: Watch Panchayat Office notice boards, ward announcements, and official district/RD&PR notices (Gramvia does not invent local meeting dates).',
  'What gets discussed: Annual village development plan (GPDP), public works, water/sanitation upkeep, MGNREGA plans, and social audits.',
  'How to prepare: Carry a short written question or community suggestion stating the exact street/ward and landmark.',
  'Follow-up tip: Politely request that accepted community priorities be recorded in the official Gram Sabha meeting minutes (resolutions).',
] as const;

/**
 * Public development plan & transparency sources.
 * Honesty commitment:
 * Zero fabricated rupee budgets, contractor names, or fake completion percentages.
 * Every card links directly to the real official government transparency portal.
 */
export const PUBLIC_DEVELOPMENT_SOURCES: PublicDevelopmentSource[] = [
  {
    id: 'dev-src-gpdp',
    title: 'Gram Panchayat Development Plan (GPDP)',
    sector: 'gpdp',
    department: 'Ministry of Panchayati Raj (Govt. of India)',
    summary:
      'Annual participatory village plan prepared by Village Panchayats with Gram Sabha inputs covering basic services, health, education, and local infrastructure.',
    whatYouCanCheck: [
      'Annual planning campaign & citizen participation guidelines',
      'Approved Gram Panchayat development priorities by state/district',
      'Public plan status published by Panchayats',
    ],
    officialPortalLabel: 'GPDP Official Portal',
    officialPortalUrl: 'https://gpdp.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Live village-specific plan data must be viewed directly on the official portal.',
  },
  {
    id: 'dev-src-egramswaraj',
    title: 'eGramSwaraj — Panchayat Works & Accounts',
    sector: 'roads_infra',
    department: 'Ministry of Panchayati Raj (Govt. of India)',
    summary:
      'National transparency portal disclosing Panchayat profiles, sanctioned annual plans, public works progress, and financial accounting snapshots.',
    whatYouCanCheck: [
      'Village Panchayat profile and elected local body summary',
      'Approved activity/work lists and public asset records',
      'Public financial disclosures published by the Panchayat',
    ],
    officialPortalLabel: 'eGramSwaraj Portal',
    officialPortalUrl: 'https://egramswaraj.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Confirm specific work amounts and completion status directly on eGramSwaraj.',
  },
  {
    id: 'dev-src-tnrd',
    title: 'Tamil Nadu RD&PR Rural Development Works',
    sector: 'roads_infra',
    department: 'Rural Development & Panchayat Raj Dept., Tamil Nadu',
    summary:
      'Official Tamil Nadu state portal for Village Panchayat administration, rural roads, streetlights, local body schemes, and public circulars.',
    whatYouCanCheck: [
      'State rural development circulars & Panchayat governance rules',
      'Information on village infrastructure & amenity programmes',
      'District/block rural development contacts',
    ],
    officialPortalLabel: 'TN RD&PR Official Portal',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Official state portal — check latest notifications and local project notices.',
  },
  {
    id: 'dev-src-mgnrega',
    title: 'MGNREGA Rural Works & Social Audit',
    sector: 'rural_employment',
    department: 'Ministry of Rural Development (Govt. of India)',
    summary:
      'Public portal disclosing sanctioned MGNREGA works such as water conservation, desilting, rural connectivity, and community asset creation.',
    whatYouCanCheck: [
      'Job Card & public muster roll transparency disclosures',
      'Categories of rural works taken up in your Panchayat',
      'Official social audit reports where uploaded',
    ],
    officialPortalLabel: 'MGNREGA Official Portal',
    officialPortalUrl: 'https://nrega.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Check exact village work lists and wage disclosures only on nrega.nic.in.',
  },
  {
    id: 'dev-src-water',
    title: 'Rural Drinking Water Supply (Jal Jeevan Mission)',
    sector: 'water_sanitation',
    department: 'Department of Drinking Water & Sanitation',
    summary:
      'Official public dashboard tracking functional household tap connection programmes and rural drinking water quality initiatives.',
    whatYouCanCheck: [
      'Public programme guidelines for household tap connections',
      'District/state-level drinking water programme dashboards',
      'Community water quality monitoring awareness',
    ],
    officialPortalLabel: 'Jal Jeevan Mission Portal',
    officialPortalUrl: 'https://jaljeevanmission.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Village-specific pipeline plans should be confirmed at your Panchayat Office.',
  },
  {
    id: 'dev-src-sanitation',
    title: 'Swachh Bharat Mission — Gramin (Sanitation)',
    sector: 'water_sanitation',
    department: 'Department of Drinking Water & Sanitation',
    summary:
      'Official rural sanitation framework covering solid & liquid waste management, household toilets, and community cleanliness assets.',
    whatYouCanCheck: [
      'Solid and liquid waste management awareness guides',
      'Community sanitation complex & cleanliness programme references',
    ],
    officialPortalLabel: 'SBM — Gramin Portal',
    officialPortalUrl: 'https://swachhbharatmission.ddws.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Verify local waste collection schedules with your Village Panchayat.',
  },
  {
    id: 'dev-src-pmayg',
    title: 'Rural Housing & Amenities (PMAY-G)',
    sector: 'housing_amenities',
    department: 'Ministry of Rural Development (via BDO & Gram Sabha)',
    summary:
      'Public rural housing portal outlining official guidelines, eligibility verification rules, and Gram Sabha oversight.',
    whatYouCanCheck: [
      'Official housing programme guidelines & FAQs',
      'Public progress dashboards maintained by the Ministry',
    ],
    officialPortalLabel: 'PMAY-G Official Portal',
    officialPortalUrl: 'https://pmayg.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
    statusNote: 'Beneficiary lists are verified strictly through Gram Sabha and BDO office.',
  },
];
