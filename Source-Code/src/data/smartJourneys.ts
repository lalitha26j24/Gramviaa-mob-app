import { SmartServiceJourney } from '@/types/servicesExplorer';

export const SMART_SERVICE_JOURNEYS: SmartServiceJourney[] = [
  {
    id: 'journey-house-ownership',
    problemStatement: 'I want to change my house ownership details',
    shortLabel: 'Change House Ownership',
    icon: 'home-outline',
    processExplanation:
      'Updating house ownership usually involves separate updates across Revenue (Patta), your Local Body (Property Tax name transfer), and your Electricity connection (EB name transfer). Start by clarifying how the ownership changed.',
    likelyServiceIds: ['srv-property-tax-transfer', 'srv-patta-transfer', 'srv-electricity-conn'],
    baseChecklist: [
      'Last paid Property Tax (house tax) receipt / assessment number',
      'Existing Patta / Chitta copy and survey number',
      'Applicant photo and accepted address proof',
    ],
    questions: [
      {
        id: 'q-reason',
        prompt: 'How did the ownership change?',
        options: [
          {
            id: 'opt-sale',
            label: 'Purchased / Sale Deed',
            extraDocuments: ['Registered Sale Deed copy', 'Recent Encumbrance Certificate (EC)'],
            additionalNote: 'Update Patta first, then Property Tax and EB name transfer.',
          },
          {
            id: 'opt-inheritance',
            label: 'Inheritance / Family Succession',
            extraDocuments: [
              'Death Certificate of previous owner',
              'Legal Heir Certificate',
              'Joint-owner consent / partition deed (if applicable)',
            ],
            additionalNote: 'Confirm legal-heir requirements at your local body and Taluk Office.',
          },
          {
            id: 'opt-gift',
            label: 'Gift / Settlement Deed',
            extraDocuments: ['Registered Gift or Settlement Deed'],
            additionalNote:
              'Carry the registered deed number when applying for Patta & tax updates.',
          },
        ],
      },
      {
        id: 'q-eb',
        prompt: 'Do you also want to change the electricity (EB) meter name?',
        options: [
          {
            id: 'opt-eb-yes',
            label: 'Yes, update EB name too',
            extraDocuments: ['Latest Electricity (EB) Bill & consumer number'],
          },
          {
            id: 'opt-eb-no',
            label: 'Not right now',
          },
        ],
      },
    ],
    safetyNote:
      'Gramvia guides you on preparation only — official transfers must be submitted through authorized government portals or local offices.',
  },
  {
    id: 'journey-college-certs',
    problemStatement: 'I need certificates for college admission or a scholarship',
    shortLabel: 'College / Scholarship',
    icon: 'school-outline',
    processExplanation:
      'Most college admissions and scholarships require matching Community, Income, and sometimes First Graduate certificates issued through TN e-Sevai.',
    likelyServiceIds: ['srv-community-cert', 'srv-income-cert', 'srv-education-cert'],
    baseChecklist: [
      'Student passport-size photograph',
      'Transfer Certificate / latest mark sheet',
      'Accepted address proof with matching spelling',
    ],
    questions: [
      {
        id: 'q-first-grad',
        prompt: 'Are you the first graduate in your family?',
        options: [
          {
            id: 'opt-fg-yes',
            label: 'Yes',
            extraDocuments: ['Family education self-declaration & parent details'],
          },
          {
            id: 'opt-fg-no',
            label: 'No / Not sure',
          },
        ],
      },
      {
        id: 'q-income',
        prompt: 'Does the institution ask for family income proof?',
        options: [
          {
            id: 'opt-inc-yes',
            label: 'Yes',
            extraDocuments: [
              'Salary slip or income self-declaration',
              'Smart Family Card (if requested)',
            ],
          },
          {
            id: 'opt-inc-no',
            label: 'No',
          },
        ],
      },
    ],
  },
  {
    id: 'journey-new-house-build',
    problemStatement: 'I want to construct or extend my house legally',
    shortLabel: 'Build / Extend House',
    icon: 'construct-outline',
    processExplanation:
      'Before laying a foundation, check land title clarity (Patta & EC) and obtain applicable building plan permission from your Panchayat or planning authority.',
    likelyServiceIds: ['srv-building-permission', 'srv-encumbrance-cert', 'srv-patta-transfer'],
    baseChecklist: [
      'Patta / registered ownership deed',
      'Proposed building plan drawing',
      'Survey sketch / plot measurements',
    ],
    questions: [
      {
        id: 'q-ec',
        prompt: 'Do you already have a recent Encumbrance Certificate (EC)?',
        options: [
          {
            id: 'opt-ec-no',
            label: 'No, I need to check EC',
            extraDocuments: ['SRO name, survey number, and search period for TNREGINET'],
          },
          {
            id: 'opt-ec-yes',
            label: 'Yes, I have EC',
          },
        ],
      },
    ],
  },
  {
    id: 'journey-water-tap',
    problemStatement: 'My family needs a new drinking water tap connection',
    shortLabel: 'Water Connection',
    icon: 'water-outline',
    processExplanation:
      'Domestic drinking water connections are handled by your Village Panchayat, Town Panchayat, or Municipality water supply wing.',
    likelyServiceIds: ['srv-drinking-water'],
    baseChecklist: [
      'Property tax receipt or occupancy proof',
      'Accepted address proof',
      'Local body water connection request form',
    ],
    questions: [
      {
        id: 'q-status',
        prompt: 'Is there already a Panchayat water pipeline on your street?',
        options: [
          {
            id: 'opt-pipe-yes',
            label: 'Yes',
            additionalNote:
              'Proceed directly to submit the connection request at your local office.',
          },
          {
            id: 'opt-pipe-no',
            label: 'No / Not sure',
            extraDocuments: ['Written street request to raise at the next Gram Sabha or office'],
            additionalNote: 'Check pipeline extension plans at the local body office first.',
          },
        ],
      },
    ],
  },
  {
    id: 'journey-rural-work',
    problemStatement: 'I am looking for village manual work under MGNREGA',
    shortLabel: 'Village Work / MGNREGA',
    icon: 'briefcase-outline',
    processExplanation:
      'Eligible rural households obtain a free Job Card from their Village Panchayat Office and submit a written demand for work.',
    likelyServiceIds: ['srv-mgnrega-jobcard', 'srv-employment-exchange'],
    baseChecklist: [
      'Rural household residence proof',
      'Passport-size photographs of adult household members',
    ],
    questions: [
      {
        id: 'q-jobcard',
        prompt: 'Does your household already have an MGNREGA Job Card?',
        options: [
          {
            id: 'opt-jc-yes',
            label: 'Yes, I have one',
            extraDocuments: ['Existing original Job Card (keep it with you after verification)'],
          },
          {
            id: 'opt-jc-no',
            label: 'No, apply for a new card',
            additionalNote: 'Request a free Job Card application at your Village Panchayat Office.',
          },
        ],
      },
    ],
    safetyNote: 'Never share bank account PINs or OTPs inside any mobile app.',
  },
  {
    id: 'journey-birth-cert',
    problemStatement: 'I need to register a birth or get a certificate copy',
    shortLabel: 'Birth / Death Record',
    icon: 'document-text-outline',
    processExplanation:
      'Check if the event was reported to CRSTN (Civil Registration System) by the hospital, then verify spellings carefully before downloading or requesting copies.',
    likelyServiceIds: ['srv-birth-death'],
    baseChecklist: [
      'Exact date and place of birth or death',
      'Parent or informant ID requested by the Registrar',
    ],
    questions: [
      {
        id: 'q-place',
        prompt: 'Where did the birth or death occur?',
        options: [
          {
            id: 'opt-hosp',
            label: 'Hospital',
            extraDocuments: ['Hospital discharge summary / medical certificate'],
          },
          {
            id: 'opt-home',
            label: 'At Home',
            extraDocuments: ['Signed local informant notice for the Village Panchayat / Registrar'],
          },
        ],
      },
    ],
  },
];
