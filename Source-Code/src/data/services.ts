import { IssueCategory, ServiceGuidePreview } from '@/types';

export const SERVICE_GUIDES: ServiceGuidePreview[] = [
  {
    id: 'community-certificate',
    title: 'Community Certificate Guidance',
    category: 'Certificates',
    summary:
      'Checklist guidance for citizens applying through Tamil Nadu e-Sevai centres or Revenue Department portals.',
    documents: [
      'Applicant photo (passport size)',
      'Address proof accepted by e-Sevai',
      'Parent or sibling community certificate (if applicable)',
      'Self-declaration form as required by the portal',
    ],
    office: 'Taluk Office / Tamil Nadu e-Sevai Centre',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: 'Pending live portal check',
  },
  {
    id: 'income-certificate',
    title: 'Income Certificate Guidance',
    category: 'Certificates',
    summary:
      'Understand standard documents commonly requested before visiting your local e-Sevai centre or VAO office.',
    documents: [
      'Applicant photograph',
      'Address proof accepted by e-Sevai',
      'Salary slip or income self-declaration (as applicable)',
      'Family card (Smart Ration Card) if requested',
    ],
    office: 'Village Administrative Officer (VAO) / Taluk Office',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: 'Pending live portal check',
  },
  {
    id: 'gram-sabha',
    title: 'Gram Sabha Participation Guide',
    category: 'Panchayat',
    summary:
      'General civic guidance on preparing agenda questions and participating constructively in Village Panchayat Gram Sabha meetings.',
    documents: [
      'No application fee required to attend',
      'Written notes on village water, road, or streetlight needs',
    ],
    office: 'Village Panchayat Office',
    officialPortalLabel: 'TN Rural Development & Panchayat Raj',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: 'Pending live portal check',
  },
  {
    id: 'birth-death-record',
    title: 'Birth & Death Certificate Info',
    category: 'Panchayat Records',
    summary:
      'Where to check registration rules and official online downloads for Tamil Nadu local bodies.',
    documents: [
      'Hospital discharge summary or registration number',
      'Date and place of birth/death',
      'Parent or informant identification as required',
    ],
    office: 'Village Panchayat / Municipality / Corporation Health Wing',
    officialPortalLabel: 'Civil Registration System (TN)',
    officialPortalUrl: 'https://www.crstn.org/',
    lastVerifiedDate: 'Pending live portal check',
  },
];

export const ISSUE_CATEGORIES: { key: IssueCategory; label: string; icon: string }[] = [
  { key: 'roads', label: 'Roads', icon: 'trail-sign-outline' },
  { key: 'drinking_water', label: 'Water', icon: 'water-outline' },
  { key: 'drainage', label: 'Drainage', icon: 'rainy-outline' },
  { key: 'streetlights', label: 'Streetlights', icon: 'bulb-outline' },
  { key: 'garbage', label: 'Garbage', icon: 'trash-outline' },
  { key: 'infrastructure', label: 'Infrastructure', icon: 'construct-outline' },
  { key: 'other', label: 'Other', icon: 'ellipsis-horizontal-circle-outline' },
];

export const OFFLINE_FAQ_PROMPTS = [
  {
    id: 'faq-guest',
    question: 'Do I need an account to use Gramvia guides?',
    answer:
      'No. You can continue as a Guest and read essential Panchayat, service, and Gram Sabha guides without registering. Optional registration only saves your local profile preferences on this device.',
  },
  {
    id: 'faq-submit',
    question: 'Does Gramvia submit my official application or complaint?',
    answer:
      'No. Gramvia is a citizen guidance platform, not a replacement for official government portals. Use Gramvia to prepare documents and drafts, then submit through the official portal or local office.',
  },
  {
    id: 'faq-family',
    question: 'What is Family Assistance Mode?',
    answer:
      'Family Assistance Mode helps a relative or community volunteer guide an elder or citizen with limited digital experience. Turning it on displays a clear banner and recommends larger readable text.',
  },
  {
    id: 'faq-privacy',
    question: 'Does Gramvia store Aadhaar, OTP, or bank details?',
    answer: 'No. Gramvia does not ask for or store Aadhaar numbers, OTPs, or banking credentials.',
  },
] as const;
