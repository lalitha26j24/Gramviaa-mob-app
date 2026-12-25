import { LearningModule, PortalTutorial, QuizQuestion } from '@/types/academy';

const VERIFIED_DATE = '2026-12-25';

export const LEARNING_MODULES: LearningModule[] = [
  // --- CITIZEN RIGHTS GUIDES ---
  {
    id: 'mod-rights-gram-sabha',
    type: 'rights',
    title: 'Your Right to Participate in Gram Sabha',
    icon: 'people-outline',
    readMinutes: 3,
    summary:
      'Every adult registered in the Village Panchayat voter list has an equal right to attend, ask polite questions, and review public spending.',
    keyPoints: [
      'You do not need any permission letter or fee to attend Gram Sabha.',
      'Women, elders, and first-time voters hold equal speaking rights.',
      'You can request that community priorities be noted in the meeting minutes (resolutions).',
    ],
    actionTip: 'Bring a short 3-line written note mentioning exact street/ward details.',
  },
  {
    id: 'mod-rights-receipts',
    type: 'rights',
    title: 'Right to Official Receipts & Acknowledgments',
    icon: 'receipt-outline',
    readMinutes: 2,
    summary:
      'Whenever you pay a government tax/fee or submit an application, you are entitled to a numbered official receipt or acknowledgment slip.',
    keyPoints: [
      'Always collect a printed or digital numbered receipt for property tax or water fees.',
      'Save your official portal acknowledgment number to check genuine status.',
      'Never rely on verbal assurances for official applications or payments.',
    ],
    actionTip: 'Photograph your paper receipt immediately so it is never lost.',
  },
  {
    id: 'mod-rights-transparency',
    type: 'rights',
    title: 'Right to Public Information Awareness',
    icon: 'eye-outline',
    readMinutes: 3,
    summary:
      'Citizens can inspect publicly disclosed Panchayat works on portals like eGramSwaraj and use statutory RTI channels where applicable.',
    keyPoints: [
      'Many annual plans and sanctioned work lists are publicly visible online without registration.',
      'Formal RTI requests follow prescribed official rules and notified fees.',
      'Ask clearly for specific records, dates, or work categories rather than vague questions.',
    ],
    actionTip: 'Check eGramSwaraj or Gram Sabha notice boards first before filing formal requests.',
  },

  // --- PANCHAYAT LEARNING MODULES ---
  {
    id: 'mod-pan-three-tiers',
    type: 'panchayat',
    title: 'Understanding the 3 Tiers of Rural Governance',
    icon: 'business-outline',
    readMinutes: 4,
    summary:
      'Learn how Village Panchayats, Panchayat Unions (Blocks), and District Panchayats divide local responsibilities.',
    keyPoints: [
      'Village Panchayat: streetlights, village roads, local drinking water, sanitation, Gram Sabha.',
      'Panchayat Union / Block (BDO): inter-village works, MGNREGA supervision, rural housing schemes.',
      'District Panchayat: district-level planning coordination across blocks.',
    ],
    actionTip:
      'Start at the closest responsible tier so your request reaches the right desk faster.',
  },
  {
    id: 'mod-pan-officials',
    type: 'panchayat',
    title: 'VAO vs. Panchayat Secretary vs. BDO',
    icon: 'git-network-outline',
    readMinutes: 3,
    summary:
      'Knowing the difference between Revenue officials and Panchayat officials prevents wasted trips between offices.',
    keyPoints: [
      'Panchayat Secretary: village local body records, house tax, streetlights, water, Gram Sabha.',
      'Block Development Officer (BDO): supervises Village Panchayats and block rural schemes.',
      'Village Administrative Officer (VAO): Revenue Dept. — community/income/nativity/land verifications.',
    ],
    actionTip: 'Use Gramvia’s Government Office Finder to verify which office handles your task.',
  },
  {
    id: 'mod-pan-gpdp',
    type: 'panchayat',
    title: 'How Annual Village Planning (GPDP) Works',
    icon: 'leaf-outline',
    readMinutes: 3,
    summary:
      'The Gram Panchayat Development Plan decides which roads, drains, water works, and amenities receive priority each year.',
    keyPoints: [
      'Planning begins with community discussions and Gram Sabha consultations.',
      'Priorities affecting multiple households (safe water, school routes, drainage) carry strong weight.',
      'Approved annual plans are published transparently on official GPDP / eGramSwaraj portals.',
    ],
    actionTip: 'Propose ward needs early in the planning cycle rather than waiting until year-end.',
  },

  // --- DIGITAL SAFETY LESSONS ---
  {
    id: 'mod-safe-otp',
    type: 'safety',
    title: 'Protect Your OTP, PIN & Banking Details',
    icon: 'shield-checkmark-outline',
    readMinutes: 2,
    summary:
      'No genuine government official or Gramvia screen will ever ask you to read out an OTP or bank PIN over a phone call.',
    keyPoints: [
      'Never share 4-digit or 6-digit OTPs with callers claiming to verify a welfare scheme.',
      'Never enter UPI PIN or ATM details to “receive” government assistance.',
      'Keep Aadhaar, bank passbook, and password copies strictly private.',
    ],
    actionTip:
      'Hang up immediately on suspicious callers and verify directly at your local office.',
  },
  {
    id: 'mod-safe-urls',
    type: 'safety',
    title: 'Spot Official Government Websites Safely',
    icon: 'lock-closed-outline',
    readMinutes: 3,
    summary:
      'Check for secure HTTPS and genuine government domains (.gov.in / .nic.in / .tn.gov.in) before entering personal information.',
    keyPoints: [
      'Ignore forwarded chat links promising instant cash benefits or free registrations.',
      'Confirm URLs start with https:// and belong to recognized official departments.',
      'Gramvia never simulates government submissions or asks for portal passwords.',
    ],
    actionTip: 'When unsure, open the portal directly through official links or visit TN e-Sevai.',
  },
  {
    id: 'mod-safe-middlemen',
    type: 'safety',
    title: 'Avoid Unverified Middlemen & Fake Promises',
    icon: 'warning-outline',
    readMinutes: 2,
    summary:
      'Many civic services are free or have officially notified modest fees — no agent can guarantee scheme approval.',
    keyPoints: [
      'Eligibility and approvals are decided strictly by authorized government officers.',
      'Always ask for an official numbered receipt before paying any fee.',
      'Keep your original Job Card, Smart Family Card, and certificates safely with your family.',
    ],
    actionTip: 'Use official helpdesks, TN e-Sevai Centres, or TN CM Helpline (1100) for help.',
  },
];

export const PORTAL_TUTORIALS: PortalTutorial[] = [
  {
    id: 'tut-umang',
    platformName: 'UMANG',
    tagline: 'Unified Mobile Application for New-age Governance',
    icon: 'apps-outline',
    officialUrl: 'https://web.umang.gov.in/',
    whatItDoes:
      'Single Government of India platform bringing hundreds of central and state citizen services, pensions, education, and utility updates into one app/portal.',
    steps: [
      'Open the official UMANG portal or app from an official app store.',
      'Choose your preferred Indian language and browse services by category or state.',
      'Register only if required for the specific service using your own mobile number.',
      'Read eligibility and document notes before submitting any official request.',
    ],
    safetyReminder: 'Never share your UMANG MPIN or login OTP with anyone.',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'tut-esevai',
    platformName: 'TN e-Sevai',
    tagline: 'Tamil Nadu Official Citizen Service Portal & Centres',
    icon: 'desktop-outline',
    officialUrl: 'https://www.tnesevai.tn.gov.in/',
    whatItDoes:
      'Official Tamil Nadu portal to apply for Revenue certificates (Community, Income, Nativity, First Graduate), social security pensions, and citizen services.',
    steps: [
      'Prepare clear scans of required documents and check name spelling consistency first.',
      'Visit an authorized TN e-Sevai Centre or use the official citizen login portal.',
      'Verify every line on the application preview screen before final submission.',
      'Keep the printed acknowledgment number to track genuine status online.',
    ],
    safetyReminder: 'Confirm official service fees on the portal and always collect a receipt.',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'tut-digilocker',
    platformName: 'DigiLocker',
    tagline: 'Official Digital Document Wallet (Govt. of India)',
    icon: 'folder-open-outline',
    officialUrl: 'https://www.digilocker.gov.in/',
    whatItDoes:
      'Secure official cloud wallet to fetch and store digitally signed certificates (mark sheets, driving licence, vehicle RC, select state certificates).',
    steps: [
      'Access DigiLocker only via digilocker.gov.in or the official Government app.',
      'Sign in using your verified mobile number and keep your security PIN private.',
      'Search by issuer (e.g., School Board, Tamil Nadu e-District) to fetch authentic digital copies.',
      'Use official issued documents when accepted for verification.',
    ],
    safetyReminder: 'Do not upload sensitive credentials to unofficial clone apps.',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'tut-mygov',
    platformName: 'MyGov',
    tagline: 'Citizen Engagement Platform (Govt. of India)',
    icon: 'chatbubbles-outline',
    officialUrl: 'https://www.mygov.in/',
    whatItDoes:
      'Official national platform where citizens read policy updates, participate in consultations, surveys, quizzes, and share civic ideas.',
    steps: [
      'Visit mygov.in to browse public campaigns, discussions, and awareness posts.',
      'Choose a topic relevant to rural development, water, health, or education.',
      'Create an account only if you wish to post ideas or join official quizzes.',
      'Verify scheme announcements on the linked official ministry website.',
    ],
    safetyReminder: 'MyGov is for civic engagement — never pay fees to join public polls.',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'tut-cpgrams',
    platformName: 'CPGRAMS',
    tagline: 'Centralized Public Grievance Redress & Monitoring System',
    icon: 'megaphone-outline',
    officialUrl: 'https://pgportal.gov.in/',
    whatItDoes:
      'Official portal to lodge and track public grievances related to central government ministries/departments and escalated citizen issues.',
    steps: [
      'Write a clear, factual summary with dates, location, and previous reference numbers.',
      'Log in on pgportal.gov.in and select the appropriate ministry/department.',
      'Attach clear supporting documents (never include passwords or OTPs).',
      'Save the official registration number to check genuine status directly on CPGRAMS.',
    ],
    safetyReminder:
      'CPGRAMS is free to use — avoid third-party websites charging fees to file grievances.',
    lastVerifiedDate: VERIFIED_DATE,
  },
];

export const ACADEMY_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'quiz-1',
    question: 'Who is allowed to attend and speak in a Village Panchayat Gram Sabha meeting?',
    options: [
      'Only elected Panchayat ward members',
      'All adult residents enrolled on the Village Panchayat voter list',
      'Only taxpayers who pay a special meeting fee',
    ],
    correctIndex: 1,
    explanation:
      'Gram Sabha is open and free to every adult registered on the Village Panchayat electoral roll.',
  },
  {
    id: 'quiz-2',
    question:
      'Does transferring Land Patta automatically update your house Property Tax owner name?',
    options: [
      'Yes, both update automatically on the same day',
      'No, Property Tax name transfer must be requested separately at your local body',
      'Only if you share your bank OTP by phone',
    ],
    correctIndex: 1,
    explanation:
      'Patta is maintained by the Revenue Department (Taluk Office), while Property Tax is updated separately by your Village Panchayat, Town Panchayat, or Municipality.',
  },
  {
    id: 'quiz-3',
    question: 'What should you do if a caller asks for your OTP to approve a government scheme?',
    options: [
      'Share the OTP quickly so the approval is not delayed',
      'Send your UPI PIN too for verification',
      'Refuse, hang up, and verify directly at an official office or portal',
    ],
    correctIndex: 2,
    explanation:
      'No genuine government official or Gramvia screen will ever ask for your OTP or bank PIN over a phone call.',
  },
  {
    id: 'quiz-4',
    question:
      'Which official Tamil Nadu portal handles Community, Income, and Nativity certificates?',
    options: [
      'TN e-Sevai (tnesevai.tn.gov.in)',
      'Any random forwarded WhatsApp link',
      'A private social media group',
    ],
    correctIndex: 0,
    explanation:
      'Community, Income, and Nativity certificates are officially applied through authorized TN e-Sevai Centres or tnesevai.tn.gov.in.',
  },
  {
    id: 'quiz-5',
    question: 'Which official platform lets you store digitally signed government certificates?',
    options: [
      'DigiLocker (digilocker.gov.in)',
      'A public comment section',
      'An unverified SMS link',
    ],
    correctIndex: 0,
    explanation:
      'DigiLocker is the official Government of India digital document wallet for issued certificates.',
  },
];
