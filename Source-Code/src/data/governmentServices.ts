import { GovernmentServiceItem } from '@/types/servicesExplorer';

const VERIFIED_DATE = '2026-12-24';

const CONFIRM_FEES =
  'Not verified live in this app. Check officially notified fees directly on the portal or responsible office.';
const CONFIRM_TIMELINE =
  'Not verified live in this app. Processing timelines depend on field verification and department workload.';

export const GOVERNMENT_SERVICES_CATALOG: GovernmentServiceItem[] = [
  // 1. Certificates
  {
    id: 'srv-community-cert',
    name: 'Community Certificate',
    category: 'certificates',
    overview:
      'Official certificate issued by the Tamil Nadu Revenue Department confirming community category for education, scholarships, and public recruitment.',
    eligibility:
      'Permanent residents of Tamil Nadu belonging to eligible notified communities meeting Revenue Department verification criteria.',
    documents: [
      'Applicant passport-size photograph',
      'Accepted proof of address',
      'Parent or sibling community certificate (if available)',
      'School Transfer Certificate / birth proof if requested',
    ],
    stepByStepProcedure: [
      'Verify exact name and parent spelling across your school and address records.',
      'Visit an authorized TN e-Sevai Centre or log into the official TN e-Sevai portal.',
      'Upload clear scans of supporting documents and submit the application.',
      'Save the official acknowledgment number to check verified status on the portal.',
    ],
    responsibleAuthority: 'Revenue Department — VAO / Revenue Inspector / Tahsildar (Taluk Office)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'TN e-Sevai Portal',
    officialApplicationUrl: 'https://www.tnesevai.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Can I apply without visiting the Taluk Office first?',
        answer:
          'Applications are submitted through TN e-Sevai or online citizen access; field verification by VAO/RI may still be required.',
      },
      {
        question: 'Should I keep the acknowledgment number?',
        answer: 'Yes — always save the official acknowledgment slip for genuine status checks.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
  {
    id: 'srv-income-cert',
    name: 'Income Certificate',
    category: 'certificates',
    overview:
      'Official document verifying annual family income, commonly required for scholarships, fee concessions, and welfare schemes.',
    eligibility: 'Residents of Tamil Nadu needing official proof of household income.',
    documents: [
      'Applicant passport-size photograph',
      'Accepted proof of address',
      'Salary slip or income self-declaration (as applicable)',
      'Smart Family Card (if requested)',
    ],
    stepByStepProcedure: [
      'Prepare accurate household income details before visiting the centre.',
      'Apply through TN e-Sevai Centre or the official TN e-Sevai portal.',
      'Respond promptly if the VAO or Revenue Inspector requests verification.',
      'Download the digitally signed certificate from the official portal once approved.',
    ],
    responsibleAuthority: 'Revenue Department — VAO / Revenue Inspector / Tahsildar',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'TN e-Sevai Portal',
    officialApplicationUrl: 'https://www.tnesevai.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'How long is an Income Certificate valid?',
        answer:
          'Validity varies by scheme/institution requirement; confirm the exact validity period printed on the issued certificate.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 2. Revenue Services
  {
    id: 'srv-patta-transfer',
    name: 'Patta Transfer & Name Change',
    category: 'revenue',
    overview:
      'Updates land ownership records (Patta/Chitta) in the Revenue Department after a property sale, gift, partition, or inheritance.',
    eligibility:
      'Lawful new landowners holding valid registered transfer documents or legal succession records.',
    documents: [
      'Registered sale deed / settlement deed / partition deed (as applicable)',
      'Existing Patta / Chitta copy and survey number details',
      'Encumbrance Certificate (EC) if requested',
      'Legal heir certificate & death certificate (in case of inheritance)',
    ],
    stepByStepProcedure: [
      'Confirm whether the transfer involves the full survey plot or a sub-division.',
      'Apply for Patta transfer through the official TN e-Services Land Records portal or TN e-Sevai Centre.',
      'Track verification by the Surveyor / VAO / Tahsildar using the official application number.',
      'Download the updated Patta once approved and then update Property Tax records separately.',
    ],
    responsibleAuthority: 'Taluk Office — Tahsildar / Zonal Deputy Tahsildar (Land Survey Wing)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'TN Land Records (e-Services)',
    officialApplicationUrl: 'https://eservices.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Does Patta transfer automatically change my Property Tax name?',
        answer:
          'No — Property Tax (house tax) name transfer must be requested separately at your Village Panchayat, Town Panchayat, or Municipality.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
  {
    id: 'srv-encumbrance-cert',
    name: 'Encumbrance Certificate (EC)',
    category: 'revenue',
    overview:
      'Official record of registered transactions on a land or property plot for a selected period, essential before buying property or applying for loans.',
    eligibility: 'Any citizen who knows the survey/document details of a property in Tamil Nadu.',
    documents: [
      'Property survey number / sub-division number or registered document number',
      'Sub-Registrar Office (SRO) name and desired search period',
    ],
    stepByStepProcedure: [
      'Collect the exact SRO name, village, survey number, and date range.',
      'Visit the official Tamil Nadu Registration Department portal (TNREGINET).',
      'Submit the EC search request online or apply for a certified copy if required.',
      'Keep the downloaded PDF safely for property or legal verification.',
    ],
    responsibleAuthority: 'Registration Department — Sub-Registrar Office (SRO)',
    applicationMethod: 'Online Portal',
    officialApplicationLabel: 'TNREGINET Official Portal',
    officialApplicationUrl: 'https://tnreginet.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Why is EC needed before changing house ownership records?',
        answer:
          'EC helps verify registered sale deeds and check whether the property has recorded transactions or charges.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 3. Agriculture
  {
    id: 'srv-agri-support',
    name: 'Farmer & Agriculture Support Guidance',
    category: 'agriculture',
    overview:
      'Access official Tamil Nadu agriculture advisories, crop support updates, soil/input services, and eligible farmer welfare registrations.',
    eligibility:
      'Cultivating farmers, landowners, or eligible agricultural households — verify exact scheme criteria on official portals.',
    documents: [
      'Land ownership or cultivation proof (Patta/Chitta/Adangal as applicable)',
      'Bank account details entered ONLY at official offices or portals',
      'Smart Family Card / farmer registration details if requested',
    ],
    stepByStepProcedure: [
      'Check the official Tamil Nadu Agriculture Department or Uzhavan service guidance for current schemes.',
      'Contact your Block Agricultural Extension Centre for local verification and advisory support.',
      'Keep land/crop cultivation records updated before applying.',
      'Save official acknowledgment receipts after every registration.',
    ],
    responsibleAuthority: 'Agriculture & Farmers Welfare Department (Block Agricultural Office)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'TN Agriculture Portal',
    officialApplicationUrl: 'https://www.tnagrisnet.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Should I share OTPs for farmer benefit SMS messages?',
        answer:
          'Never share OTPs or bank PINs with unknown callers claiming instant subsidy approval.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 4. Education
  {
    id: 'srv-education-cert',
    name: 'First Graduate & Scholarship Guidance',
    category: 'education',
    overview:
      'Guidance on obtaining First Graduate certificates via e-Sevai and discovering official state/national scholarship portals for students.',
    eligibility:
      'Students meeting official Tamil Nadu/National Scholarship Portal criteria (verify exact income and family rules online).',
    documents: [
      'Student photograph and school/college bonafide or admission proof',
      'Transfer Certificate / previous mark sheet',
      'Income & Community certificates (if required by the scholarship)',
      'Family education declaration (for First Graduate certificate)',
    ],
    stepByStepProcedure: [
      'Confirm scholarship deadlines and required certificates directly with your institution or official portal.',
      'Apply for missing certificates (Community/Income/First Graduate) via TN e-Sevai.',
      'Double-check name spelling across mark sheets and certificates before submission.',
      'Submit through the institution or official scholarship portal and keep the reference number.',
    ],
    responsibleAuthority: 'School/Higher Education Dept. / Revenue Dept. (for certificates)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'National Scholarship Portal',
    officialApplicationUrl: 'https://scholarships.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Where do I apply for the First Graduate Certificate?',
        answer: 'Apply via TN e-Sevai Centre or the official TN e-Sevai portal.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu & India',
  },

  // 5. Employment
  {
    id: 'srv-mgnrega-jobcard',
    name: 'MGNREGA Job Card & Work Demand',
    category: 'employment',
    overview:
      'Provides rural households with a Job Card to request guaranteed unskilled manual wage employment through their Village Panchayat.',
    eligibility:
      'Adult members of rural households willing to perform unskilled manual work under current statutory rules.',
    documents: [
      'Rural household residence proof requested by the Panchayat',
      'Passport-size photographs of adult household members',
      'Bank/post office account details (submitted ONLY at official office)',
    ],
    stepByStepProcedure: [
      'Apply for a household Job Card at your Village Panchayat Office.',
      'Verify every willing adult member’s name on the issued Job Card.',
      'Submit a written demand for work and collect a dated acknowledgment receipt.',
      'Keep your original Job Card with you and check official muster/work records.',
    ],
    responsibleAuthority: 'Village Panchayat Office & Block Development Office (BDO)',
    applicationMethod: 'In-Person Office',
    officialApplicationLabel: 'MGNREGA Official Portal',
    officialApplicationUrl: 'https://nrega.nic.in/',
    feesAndTimelines: {
      feesVerified: true,
      feesNote: 'Free — applying for a Job Card and demanding work requires no fee.',
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Should I hand over my Job Card permanently?',
        answer: 'No — keep your Job Card safely with your household.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'India (implemented in Tamil Nadu)',
  },
  {
    id: 'srv-employment-exchange',
    name: 'Employment Exchange Registration',
    category: 'employment',
    overview:
      'Register educational qualifications with the Tamil Nadu Department of Employment and Training to receive employment and career updates.',
    eligibility:
      'Eligible job seekers residing in Tamil Nadu with recognized educational qualifications.',
    documents: [
      'Educational qualification certificates / mark sheets',
      'Community certificate (if claiming category reservation)',
      'Address proof and passport-size photo',
    ],
    stepByStepProcedure: [
      'Visit the official TN Velaivaaippu (Employment Exchange) portal.',
      'Create your citizen account and enter verified academic details carefully.',
      'Review renewal dates shown on your registration card.',
      'Save your registration number and renewal reminder safely.',
    ],
    responsibleAuthority: 'Department of Employment and Training, Tamil Nadu',
    applicationMethod: 'Online Portal',
    officialApplicationLabel: 'TN Velaivaaippu Portal',
    officialApplicationUrl: 'https://tnvelaivaaippu.gov.in/',
    feesAndTimelines: {
      feesVerified: true,
      feesNote: 'Free — standard citizen registration on the official portal has no fee.',
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Why must I remember my renewal date?',
        answer: 'Timely renewal keeps your employment seniority active as per department rules.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 6. Housing
  {
    id: 'srv-property-tax-transfer',
    name: 'Property Tax Name Transfer (House Ownership)',
    category: 'housing',
    overview:
      'Updates the assessed owner name on your house/property tax record at the Village Panchayat, Town Panchayat, Municipality, or Corporation after sale, gift, or inheritance.',
    eligibility:
      'New lawful house/property owners with registered ownership documents or legal succession proof.',
    documents: [
      'Last paid Property Tax (house tax) receipt / assessment number',
      'Registered sale deed, gift deed, or settlement deed',
      'Updated Patta copy (if applicable)',
      'Death certificate & Legal Heir certificate (if inherited)',
      'No-dues confirmation (clear pending property tax if any)',
    ],
    stepByStepProcedure: [
      'Check and clear any pending property tax dues for the existing assessment number.',
      'Submit the name-transfer application at your local body office (or TN Urban ePay for urban local bodies).',
      'Attach copies of registered deed/legal heir records and retain the acknowledgment receipt.',
      'Verify that the next tax receipt prints the updated owner name accurately.',
    ],
    responsibleAuthority:
      'Village Panchayat / Town Panchayat / Municipality / Corporation Revenue Wing',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'TN Urban ePay (Urban Bodies)',
    officialApplicationUrl: 'https://tnurbanepay.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question:
          'I bought a house — do I need both Patta transfer and Property Tax name transfer?',
        answer:
          'Yes. Patta updates land records at the Taluk Office, while Property Tax updates house assessment at your Panchayat/Municipality.',
      },
      {
        question: 'What if the previous owner passed away?',
        answer:
          'Keep the death certificate and legal heir certificate ready, and check with your local body office for any joint-owner consent requirement.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
  {
    id: 'srv-rural-housing',
    name: 'Rural Housing Scheme Guidance',
    category: 'housing',
    overview:
      'Discover official rural housing support programmes administered through Village Panchayats and Block Development Offices.',
    eligibility:
      'Determined strictly by official government scheme guidelines and beneficiary lists — confirm at your BDO office.',
    documents: [
      'Household residence & Smart Family Card details',
      'Land/site ownership document (Patta) as required',
      'Income/category certificates if specified by the scheme',
    ],
    stepByStepProcedure: [
      'Check current housing scheme eligibility notices at the Village Panchayat or BDO office.',
      'Verify beneficiary announcements through Gram Sabha meetings and official RD&PR portals.',
      'Never pay intermediaries for housing scheme inclusion.',
      'Retain official acknowledgment slips if submitting an application.',
    ],
    responsibleAuthority: 'Block Development Office (BDO) & Village Panchayat',
    applicationMethod: 'In-Person Office',
    officialApplicationLabel: 'TN RD&PR Portal',
    officialApplicationUrl: 'https://www.tnrd.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Can Gramvia check if my name is on a housing list?',
        answer:
          'No — Gramvia has no live government database access; verify lists officially at your BDO office or Gram Sabha.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 7. Health & Welfare
  {
    id: 'srv-health-welfare',
    name: 'Health Insurance & Welfare Pension Guidance',
    category: 'health_welfare',
    overview:
      'Official pointers for Tamil Nadu health protection schemes and social security pensions (old age, widow, disability support).',
    eligibility:
      'Depends on specific scheme rules (age, income, disability/household status). Confirm on the official portal.',
    documents: [
      'Smart Family Card (Ration Card)',
      'Age / income / disability / death certificate as required by the scheme',
      'Applicant photograph and bank details entered ONLY at official centres',
    ],
    stepByStepProcedure: [
      'Check the relevant official department portal (CMCHIS or Social Welfare / TN e-Sevai).',
      'Confirm required supporting certificates before applying.',
      'Apply at the designated e-Sevai Centre, Taluk Office, or empaneled helpdesk.',
      'Save your official acknowledgment slip for verified tracking.',
    ],
    responsibleAuthority: 'Health & Family Welfare / Social Welfare / Revenue Dept. (Taluk Office)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'CMCHIS Official Portal',
    officialApplicationUrl: 'https://www.cmchistn.com/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Does Gramvia store my medical or Aadhaar records?',
        answer: 'No — keep sensitive medical, Aadhaar, and bank records strictly offline/official.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 8. Local Panchayat Services
  {
    id: 'srv-birth-death',
    name: 'Birth & Death Certificate Registration',
    category: 'local_panchayat',
    overview:
      'Register births/deaths occurring in the local body and download official certificates through the Civil Registration System (TN).',
    eligibility: 'Parents, family members, or authorized informants within the local body limits.',
    documents: [
      'Hospital discharge summary / medical certificate (if institutional)',
      'Date, time, and exact place of birth or death',
      'Parent or informant identification requested by the Registrar',
    ],
    stepByStepProcedure: [
      'Check whether the hospital already reported the event to CRSTN.',
      'For home events or corrections, contact your local Registrar (Panchayat / Municipality / Corporation).',
      'Verify spellings carefully before certificate generation.',
      'Download official copies from CRSTN when available.',
    ],
    responsibleAuthority: 'Local Registrar of Births & Deaths (Local Body)',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'CRSTN Official Portal',
    officialApplicationUrl: 'https://www.crstn.org/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Is a hospital discharge slip the same as a Birth Certificate?',
        answer:
          'No — always obtain the official registered Birth Certificate from CRSTN/Registrar.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
  {
    id: 'srv-gram-sabha',
    name: 'Gram Sabha Participation & Petitions',
    category: 'local_panchayat',
    overview:
      'Open village assembly where registered voters review Panchayat plans, budgets, and raise local priorities directly.',
    eligibility: 'All adults listed on the Village Panchayat electoral roll.',
    documents: [
      'No documents required to attend',
      'Optional written petition or note for meeting minutes',
    ],
    stepByStepProcedure: [
      'Check local notice boards for the scheduled meeting date and venue.',
      'Write down key village issues (water, lighting, roads, drainage) clearly.',
      'Attend on time and sign the attendance register.',
      'Ask for your issue/proposal to be recorded in the Gram Sabha resolution.',
    ],
    responsibleAuthority: 'Village Panchayat Office (President & Secretary)',
    applicationMethod: 'In-Person Office',
    officialApplicationLabel: 'TN RD&PR Portal',
    officialApplicationUrl: 'https://www.tnrd.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: true,
      feesNote: 'Free — attending and speaking at Gram Sabha requires no fee.',
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Can women and young voters speak in Gram Sabha?',
        answer: 'Yes — every registered voter in the village has equal right to participate.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 9. Utilities
  {
    id: 'srv-drinking-water',
    name: 'Household Drinking Water Connection',
    category: 'utilities',
    overview:
      'Apply for a new domestic tap connection or request leak/supply repairs from your local body water supply wing.',
    eligibility: 'Owners or lawful occupants of premises within the local body pipeline area.',
    documents: [
      'Property tax receipt or ownership/occupancy proof',
      'Accepted address proof',
      'Local body water connection request form',
    ],
    stepByStepProcedure: [
      'Confirm pipeline availability on your street at the local body office.',
      'Submit the written connection request with supporting proofs.',
      'Coordinate the local technical inspection.',
      'Pay notified fees ONLY against an official numbered receipt.',
    ],
    responsibleAuthority: 'Village Panchayat / Municipality Water Supply Wing',
    applicationMethod: 'In-Person Office',
    officialApplicationLabel: 'TN RD&PR Portal',
    officialApplicationUrl: 'https://www.tnrd.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'What about broken pipelines or low pressure?',
        answer:
          'Prepare a clear draft with street landmark in Report Issues and submit to the local water wing or CM Helpline.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
  {
    id: 'srv-electricity-conn',
    name: 'Electricity Service Connection / Name Change',
    category: 'utilities',
    overview:
      'Guidance on requesting a new domestic EB connection or transferring an electricity meter name after a change in house ownership.',
    eligibility: 'Property owners or authorized tenants with valid ownership/occupancy proof.',
    documents: [
      'Existing EB consumer number / last bill (for name change)',
      'Property ownership proof (Sale deed / Property tax receipt / Patta)',
      'Consent letter or indemnity if requested by TANGEDCO/TNPDCL',
    ],
    stepByStepProcedure: [
      'Keep your latest electricity bill and ownership documents handy.',
      'Visit the official Tamil Nadu electricity consumer portal.',
      'Choose New Connection or Name Transfer and upload required proofs.',
      'Save the official application reference number and receipt.',
    ],
    responsibleAuthority: 'Tamil Nadu Power Distribution Utility (TNPDCL / TANGEDCO)',
    applicationMethod: 'Online Portal',
    officialApplicationLabel: 'TANGEDCO / TNPDCL Portal',
    officialApplicationUrl: 'https://www.tangedco.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'After buying a house, should I update the EB connection name too?',
        answer:
          'Yes — updating EB name alongside Patta and Property Tax prevents billing and ownership confusion later.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },

  // 10. Permissions & Registration
  {
    id: 'srv-building-permission',
    name: 'Building Plan Permission',
    category: 'permissions_registration',
    overview:
      'Check statutory approval requirements before building a new house or making major structural extensions in Panchayat or urban limits.',
    eligibility: 'Landowners proposing regulated construction or extensions.',
    documents: [
      'Patta / registered sale deed',
      'Proposed building plan drawing',
      'Encumbrance Certificate (EC) or survey sketch if requested',
      'Site photographs and applicable NOCs',
    ],
    stepByStepProcedure: [
      'Verify whether your plot uses the Village Panchayat/single-window portal or DTCP planning approval.',
      'Prepare accurate plot boundaries and setback drawings.',
      'Submit through the authorized official portal or local office.',
      'Retain the signed approval order before starting construction.',
    ],
    responsibleAuthority: 'Village Panchayat / Local Body / DTCP Planning Authority',
    applicationMethod: 'Hybrid (Online / Office)',
    officialApplicationLabel: 'Tamil Nadu Govt. Portal',
    officialApplicationUrl: 'https://www.tn.gov.in/',
    feesAndTimelines: {
      feesVerified: false,
      feesNote: CONFIRM_FEES,
      timelinesVerified: false,
      timelinesNote: CONFIRM_TIMELINE,
    },
    faqs: [
      {
        question: 'Can I start construction while approval is pending?',
        answer: 'Do not begin construction before confirming required formal approval.',
      },
    ],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
    jurisdiction: 'Tamil Nadu, India',
  },
];
