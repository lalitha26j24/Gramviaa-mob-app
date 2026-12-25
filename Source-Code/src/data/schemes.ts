import { GovernmentScheme } from '@/types/schemes';

const VERIFIED_DATE = '2026-12-24';

export const SCHEME_SUGGESTION_DISCLAIMER =
  'Eligibility suggestions are guidance only based on the tags you select. Actual eligibility, benefit amounts, and deadlines are decided strictly by the official government department — always verify on the official portal.';

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  // --- CENTRAL SCHEMES ---
  {
    id: 'sch-mgnrega',
    name: 'MGNREGA Rural Employment Guarantee',
    level: 'central',
    category: 'employment',
    department: 'Ministry of Rural Development (via Village Panchayat)',
    summary:
      'Statutory framework guaranteeing unskilled manual wage employment opportunities to willing rural households.',
    benefits: [
      'Free household Job Card issued through the Village Panchayat',
      'Wage employment opportunity for registered adult household members',
      'Transparent public work and muster roll records on the official portal',
    ],
    benefitsNote:
      'Current statutory wage rates and annual day limits follow official government notifications — confirm locally.',
    eligibilityCriteria: [
      'Adult members of a rural household residing in a Village Panchayat',
      'Willing to perform unskilled manual work',
    ],
    eligibilityTags: ['rural', 'worker', 'family'],
    requiredDocuments: [
      'Rural household residence proof',
      'Passport-size photographs of adult household members',
      'Bank/post office account details (submitted ONLY at official office)',
    ],
    applicationChannel: 'Village Panchayat Office / Block Development Office (BDO)',
    officialApplicationLabel: 'MGNREGA Official Portal',
    officialApplicationUrl: 'https://nrega.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-pm-kisan',
    name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    level: 'central',
    category: 'agriculture',
    department: 'Ministry of Agriculture & Farmers Welfare',
    summary:
      'Central income support programme for eligible landholding farmer families across India.',
    benefits: [
      'Direct benefit transfer income support installments to eligible farmer families',
      'Online beneficiary status check through the official portal',
    ],
    benefitsNote:
      'Installment amounts, exclusion criteria, and e-KYC requirements are governed by current official guidelines.',
    eligibilityCriteria: [
      'Eligible landholding farmer families holding cultivable land records',
      'Subject to official exclusion categories listed on pmkisan.gov.in',
    ],
    eligibilityTags: ['farmer', 'rural', 'family'],
    requiredDocuments: [
      'Cultivable land record proof (Patta/Chitta)',
      'Identity and bank details entered ONLY on the official portal or CSC/e-Sevai',
    ],
    applicationChannel: 'PM-KISAN Official Portal / Common Service Centre / Agricultural Office',
    officialApplicationLabel: 'PM-KISAN Official Portal',
    officialApplicationUrl: 'https://pmkisan.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-nsp',
    name: 'National Scholarship Portal (NSP) Schemes',
    level: 'central',
    category: 'education',
    department: 'Ministry of Electronics & IT / Central Ministries',
    summary:
      'Unified central portal for pre-matric, post-matric, and merit-cum-means scholarships for students.',
    benefits: [
      'Fee/maintenance scholarship assistance for eligible school and college students',
      'Centralized online application and verified status tracking',
    ],
    benefitsNote:
      'Academic percentage, income ceilings, and yearly closing dates vary by scheme — verify directly on NSP.',
    eligibilityCriteria: [
      'Enrolled students meeting the specific central scholarship’s income, category, or merit norms',
    ],
    eligibilityTags: ['student', 'family'],
    requiredDocuments: [
      'Student photo and institution verification details',
      'Previous academic mark sheet / bonafide certificate',
      'Income and Community certificates (where applicable)',
      'Student bank details entered ONLY on the official NSP portal',
    ],
    applicationChannel: 'National Scholarship Portal (Online)',
    officialApplicationLabel: 'National Scholarship Portal',
    officialApplicationUrl: 'https://scholarships.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-pmay-g',
    name: 'Pradhan Mantri Awaas Yojana — Gramin (PMAY-G)',
    level: 'central',
    category: 'housing',
    department: 'Ministry of Rural Development (via BDO & Gram Sabha)',
    summary:
      'Rural housing support programme aimed at assisting eligible houseless or kutcha-house families in rural areas.',
    benefits: [
      'Financial assistance support for construction of a pucca rural house with basic amenities',
      'Convergence guidance for sanitation and household facilities as notified',
    ],
    benefitsNote:
      'Selection follows official SECC/Awaas+ verification and Gram Sabha approval — confirm eligibility at your BDO.',
    eligibilityCriteria: [
      'Rural households meeting official housing deprivation and inclusion criteria',
      'Verified through official beneficiary lists and Gram Sabha',
    ],
    eligibilityTags: ['rural', 'family'],
    requiredDocuments: [
      'Household residence / Smart Family Card details',
      'House site/land ownership proof as requested by BDO',
      'Bank/post office account submitted ONLY at official office',
    ],
    applicationChannel: 'Gram Sabha / Block Development Office (BDO)',
    officialApplicationLabel: 'PMAY-G Official Portal',
    officialApplicationUrl: 'https://pmayg.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-pmjay',
    name: 'Ayushman Bharat — PM-JAY Health Cover',
    level: 'central',
    category: 'health',
    department: 'National Health Authority (NHA)',
    summary:
      'Central health assurance programme providing cashless secondary and tertiary hospital care cover for eligible families.',
    benefits: [
      'Cashless hospitalization support at empaneled public and private hospitals',
      'Integrated with Tamil Nadu state health protection where applicable',
    ],
    benefitsNote:
      'Exact family coverage rules, age criteria, and empaneled hospital list must be verified on the official portal.',
    eligibilityCriteria: [
      'Families identified under official deprivation/eligibility databases or notified expansions (e.g., eligible seniors)',
    ],
    eligibilityTags: ['family', 'senior', 'rural'],
    requiredDocuments: [
      'Smart Family Card (Ration Card) / official family ID',
      'Identity verification completed ONLY at empaneled hospital/official portal',
    ],
    applicationChannel: 'PM-JAY Official Portal / Empaneled Hospital Helpdesk',
    officialApplicationLabel: 'PM-JAY Beneficiary Portal',
    officialApplicationUrl: 'https://pmjay.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },

  // --- TAMIL NADU STATE SCHEMES ---
  {
    id: 'sch-tn-cmchis',
    name: 'Chief Minister’s Comprehensive Health Insurance (CMCHIS)',
    level: 'tamil_nadu',
    category: 'health',
    department: 'Health & Family Welfare Department, Tamil Nadu',
    summary:
      'Tamil Nadu state health insurance scheme providing cashless medical and surgical treatment at empaneled hospitals.',
    benefits: [
      'Cashless treatment coverage for listed medical/surgical procedures at empaneled hospitals',
      'Dedicated Tamil Nadu state grievance and hospital helpdesk support',
    ],
    benefitsNote:
      'Annual income ceiling, eligible procedures, and card enrollment process should be confirmed on the official CMCHIS portal.',
    eligibilityCriteria: [
      'Resident families in Tamil Nadu meeting the officially notified annual family income limit',
      'Listed on a valid Smart Family Card (Ration Card)',
    ],
    eligibilityTags: ['family', 'senior', 'rural', 'woman', 'disability'],
    requiredDocuments: [
      'Valid Tamil Nadu Smart Family Card (Ration Card)',
      'Income certificate issued by Revenue authority / VAO (as required)',
      'ID proof verified ONLY at official District CMCHIS kiosk / hospital',
    ],
    applicationChannel: 'District Collectorate CMCHIS Kiosk / Official Portal',
    officialApplicationLabel: 'CMCHIS Official Portal',
    officialApplicationUrl: 'https://www.cmchistn.com/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-tn-magalir-urimai',
    name: 'Kalaignar Magalir Urimai Thittam',
    level: 'tamil_nadu',
    category: 'women_family',
    department: 'Special Programme Implementation / Government of Tamil Nadu',
    summary:
      'Tamil Nadu women-head-of-household monthly rights assistance programme recognizing women’s household contribution.',
    benefits: [
      'Monthly direct financial rights support to eligible women heads of households',
      'Promotes household financial dignity and economic stability',
    ],
    benefitsNote:
      'Exact monthly amount, income/asset norms, and application window openings follow official Tamil Nadu Government orders.',
    eligibilityCriteria: [
      'Eligible women heads of households residing in Tamil Nadu meeting notified age, income, and household rules',
      'Verification handled officially via Tamil Nadu Ration Card & government camps/portals',
    ],
    eligibilityTags: ['woman', 'family', 'rural'],
    requiredDocuments: [
      'Smart Family Card (Ration Card)',
      'Active bank account & identity verification submitted ONLY through official Tamil Nadu channels',
    ],
    applicationChannel: 'Official Tamil Nadu Government Camps / TN Portal',
    officialApplicationLabel: 'Tamil Nadu Government Portal',
    officialApplicationUrl: 'https://www.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-tn-pudhumai-penn',
    name: 'Pudhumai Penn (Higher Education Assurance)',
    level: 'tamil_nadu',
    category: 'education',
    department: 'Social Welfare & Women Empowerment Dept., Tamil Nadu',
    summary:
      'State higher-education support programme encouraging girl students from government schools to pursue college/diploma studies.',
    benefits: [
      'Monthly higher-education assistance for eligible girl students during diploma/degree study',
      'Supports retention of young women in colleges and vocational courses',
    ],
    benefitsNote:
      'Confirm school-attendance criteria, eligible courses, and exact monthly benefit directly on official Tamil Nadu portals.',
    eligibilityCriteria: [
      'Girl students pursuing eligible undergraduate, diploma, or ITI courses after studying in notified government schools in Tamil Nadu',
    ],
    eligibilityTags: ['student', 'woman'],
    requiredDocuments: [
      'School study / bonafide certificate confirming eligible government school years',
      'College/ITI admission proof',
      'Student bank account submitted ONLY through college / official portal',
    ],
    applicationChannel: 'College Nodal Officer / Official TN Social Welfare Portal',
    officialApplicationLabel: 'TN Social Welfare Portal',
    officialApplicationUrl: 'https://www.tn.gov.in/department/30',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-tn-oap-pension',
    name: 'TN Social Security Pensions (Old Age / Widow / Disability)',
    level: 'tamil_nadu',
    category: 'social_security',
    department: 'Revenue & Disaster Management Dept., Tamil Nadu',
    summary:
      'Monthly social security pension support for eligible senior citizens, widows, and differently-abled citizens in Tamil Nadu.',
    benefits: [
      'Monthly pension assistance paid directly to eligible beneficiaries',
      'Accessible online submission through authorized TN e-Sevai Centres',
    ],
    benefitsNote:
      'Pension categories, age thresholds, and monthly amounts follow current Tamil Nadu Government orders — verify at Taluk Office or e-Sevai.',
    eligibilityCriteria: [
      'Tamil Nadu residents meeting specific category criteria (age for Old Age Pension, widowhood, or certified disability) and destitute/income rules',
    ],
    eligibilityTags: ['senior', 'woman', 'disability', 'rural'],
    requiredDocuments: [
      'Applicant photograph and Smart Family Card',
      'Age proof (for Old Age Pension)',
      'Death certificate of spouse (for Widow Pension) or Disability ID/certificate (for Disability Pension)',
      'Income/residence verification handled by VAO / Tahsildar',
    ],
    applicationChannel: 'TN e-Sevai Centre / Taluk Office (Special Tahsildar SSS)',
    officialApplicationLabel: 'TN e-Sevai Portal',
    officialApplicationUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-tn-uzhavan-agri',
    name: 'Tamil Nadu Agriculture & Uzhavan Services',
    level: 'tamil_nadu',
    category: 'agriculture',
    department: 'Agriculture & Farmers Welfare Dept., Tamil Nadu',
    summary:
      'State agricultural advisory, subsidy registration, seed/fertilizer stock info, and crop insurance guidance for Tamil Nadu farmers.',
    benefits: [
      'Official updates on state agricultural subsidies, inputs, and weather advisories',
      'Direct registration pointers for farm mechanization and crop insurance',
    ],
    benefitsNote:
      'Subsidy percentages, crop seasons, and deadlines change each season — confirm at your Block Agricultural Extension Centre.',
    eligibilityCriteria: ['Farmers and agricultural landowners cultivating within Tamil Nadu'],
    eligibilityTags: ['farmer', 'rural'],
    requiredDocuments: [
      'Land/cultivation records (Patta / Chitta / Adangal as required)',
      'Bank details submitted ONLY at official agriculture offices or portals',
    ],
    applicationChannel: 'Block Agricultural Extension Centre / TN Agrisnet Portal',
    officialApplicationLabel: 'TN Agriculture Portal',
    officialApplicationUrl: 'https://www.tnagrisnet.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'sch-tn-housing-rdpr',
    name: 'Tamil Nadu Rural Housing & Sanitation Support',
    level: 'tamil_nadu',
    category: 'housing',
    department: 'Rural Development & Panchayat Raj (RD&PR), Tamil Nadu',
    summary:
      'State rural development programmes covering rural housing improvement, safe drinking water, and household sanitation.',
    benefits: [
      'Programme support aligned with official Tamil Nadu rural housing and sanitation orders',
      'Local planning visibility through Village Panchayat and Gram Sabha',
    ],
    benefitsNote:
      'Beneficiary lists and eligibility rules are finalized strictly through official BDO/Gram Sabha verification.',
    eligibilityCriteria: [
      'Eligible rural households in Tamil Nadu listed under notified housing or sanitation surveys',
    ],
    eligibilityTags: ['rural', 'family'],
    requiredDocuments: [
      'Smart Family Card and residence proof',
      'House site/land document (Patta) where applicable',
    ],
    applicationChannel: 'Village Panchayat Office / Block Development Office (BDO)',
    officialApplicationLabel: 'TN RD&PR Portal',
    officialApplicationUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
  },
];
