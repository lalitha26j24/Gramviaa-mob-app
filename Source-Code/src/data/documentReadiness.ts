import { DocumentReadinessTemplate } from '@/types/documentReadiness';

const VERIFIED_DATE = '2026-12-24';

export const READINESS_DISCLAIMER =
  'This readiness score measures your document preparation only — it does NOT guarantee government eligibility, verification, or approval.';

export const DOCUMENT_READINESS_TEMPLATES: DocumentReadinessTemplate[] = [
  {
    id: 'rd-property-tax-transfer',
    serviceName: 'Property Tax Name Transfer (House Ownership)',
    category: 'Housing & Local Body',
    responsibleOffice:
      'Village Panchayat / Town Panchayat / Municipality / Corporation Revenue Wing',
    officialPortalLabel: 'TN Urban ePay Portal',
    officialPortalUrl: 'https://tnurbanepay.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    baseDocuments: [
      {
        id: 'pt-receipt',
        name: 'Latest paid Property Tax receipt / assessment number',
        reason: 'Identifies the existing house tax assessment and confirms paid status.',
      },
      {
        id: 'pt-photo',
        name: 'Applicant passport-size photograph',
        reason: 'Used on the name-transfer request form if required locally.',
      },
      {
        id: 'pt-address',
        name: 'Accepted address proof copy',
        reason: 'Verifies current correspondence address of the new owner.',
      },
    ],
    questions: [
      {
        id: 'pt-q-basis',
        prompt: 'How did the house ownership change?',
        options: [
          {
            id: 'opt-sale',
            label: 'Purchased (Sale Deed)',
            extraDocuments: [
              {
                id: 'pt-sale-deed',
                name: 'Registered Sale Deed copy',
                reason: 'Primary legal proof of property purchase.',
                addedByAnswer: 'Purchased (Sale Deed)',
              },
            ],
            extraPrerequisites: [
              'Confirm Patta transfer has been applied for or completed with the Revenue Dept.',
            ],
          },
          {
            id: 'opt-inherit',
            label: 'Inheritance / Family Succession',
            extraDocuments: [
              {
                id: 'pt-death',
                name: 'Death Certificate of previous owner',
                reason: 'Confirms legal succession trigger.',
                addedByAnswer: 'Inheritance',
              },
              {
                id: 'pt-heir',
                name: 'Legal Heir Certificate',
                reason: 'Identifies rightful family heirs for transfer.',
                addedByAnswer: 'Inheritance',
              },
            ],
            extraPrerequisites: [
              'Check whether written consent from co-heirs is required by your local body office.',
            ],
          },
          {
            id: 'opt-gift',
            label: 'Gift / Settlement Deed',
            extraDocuments: [
              {
                id: 'pt-gift-deed',
                name: 'Registered Gift or Settlement Deed copy',
                reason: 'Primary proof of non-sale transfer.',
                addedByAnswer: 'Gift / Settlement Deed',
              },
            ],
          },
        ],
      },
      {
        id: 'pt-q-dues',
        prompt: 'Are all previous property tax dues cleared?',
        options: [
          { id: 'opt-dues-yes', label: 'Yes, fully paid' },
          {
            id: 'opt-dues-no',
            label: 'No / Not sure',
            extraPrerequisites: [
              'Clear pending property tax arrears and keep the latest official receipt before applying.',
            ],
            extraWarnings: [
              'Applications with unpaid property tax arrears are commonly held back or rejected.',
            ],
          },
        ],
      },
    ],
    basePrerequisites: [
      'Ensure applicant name spelling matches the registered ownership document.',
      'Check if Electricity (EB) connection name transfer is also needed afterward.',
    ],
    preparationSteps: [
      'Arrange original documents alongside clear, uncropped photocopies.',
      'Write down the assessment number and ward number on the cover sheet.',
      'Submit at your local body office (or TN Urban ePay for supported urban bodies).',
      'Collect and store the official numbered acknowledgment receipt.',
    ],
    baseWarnings: [
      'Never pay cash without receiving an official numbered receipt.',
      'Fees and timelines vary by local body — verify directly at the office or portal.',
      'Do not store Aadhaar numbers, OTPs, or banking credentials inside this app.',
    ],
  },
  {
    id: 'rd-community-cert',
    serviceName: 'Community Certificate (TN e-Sevai)',
    category: 'Certificates',
    responsibleOffice: 'Revenue Department — VAO / RI / Tahsildar (Taluk Office)',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    baseDocuments: [
      {
        id: 'cc-photo',
        name: 'Applicant passport-size photograph',
        reason: 'Printed on the application and issued certificate.',
      },
      {
        id: 'cc-address',
        name: 'Accepted address proof copy',
        reason: 'Supports residence verification within the village/ward.',
      },
      {
        id: 'cc-school',
        name: 'School Transfer Certificate / birth record',
        reason: 'Supports name, date of birth, and community entry.',
      },
      {
        id: 'cc-parent',
        name: 'Parent or sibling Community Certificate',
        reason: 'Key supporting proof for Revenue verification.',
      },
    ],
    questions: [
      {
        id: 'cc-q-parent',
        prompt: 'Do you have a parent or sibling community certificate ready?',
        options: [
          { id: 'opt-pc-yes', label: 'Yes' },
          {
            id: 'opt-pc-no',
            label: 'No / Searching',
            extraPrerequisites: [
              'Ask the e-Sevai Centre or VAO office what alternate supporting proof is accepted.',
            ],
            extraWarnings: [
              'Missing parent/sibling certificate may trigger extra field verification or delay.',
            ],
          },
        ],
      },
    ],
    basePrerequisites: [
      'Verify exact spelling and initials across school and address documents.',
      'Ensure applicant or family resides at the stated address during VAO verification.',
    ],
    preparationSteps: [
      'Scan documents clearly at good lighting with all edges visible.',
      'Visit an authorized TN e-Sevai Centre or apply online via the official portal.',
      'Review every field on the preview screen before final submission.',
      'Save the official acknowledgment number to check verified status.',
    ],
    baseWarnings: [
      'Never submit blurry or cropped scans.',
      'Confirm notified e-Sevai service fee and current processing timeline at the centre.',
    ],
  },
  {
    id: 'rd-income-cert',
    serviceName: 'Income Certificate (TN e-Sevai)',
    category: 'Certificates',
    responsibleOffice: 'Revenue Department — VAO / RI / Tahsildar',
    officialPortalLabel: 'TN e-Sevai Portal',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    baseDocuments: [
      {
        id: 'ic-photo',
        name: 'Applicant passport-size photograph',
        reason: 'Required on the official e-Sevai application.',
      },
      {
        id: 'ic-address',
        name: 'Accepted address proof copy',
        reason: 'Confirms current residential address.',
      },
      {
        id: 'ic-ration',
        name: 'Smart Family Card (Ration Card)',
        reason: 'Verifies household members when requested.',
      },
      {
        id: 'ic-decl',
        name: 'Income self-declaration / salary proof',
        reason: 'States household annual income source.',
      },
    ],
    questions: [
      {
        id: 'ic-q-salaried',
        prompt: 'Does any earning member receive a formal monthly salary?',
        options: [
          {
            id: 'opt-sal-yes',
            label: 'Yes (Salaried)',
            extraDocuments: [
              {
                id: 'ic-slip',
                name: 'Recent salary slip / employer certificate',
                reason: 'Supports declared salaried income.',
                addedByAnswer: 'Salaried member',
              },
            ],
          },
          { id: 'opt-sal-no', label: 'No (Self-employed / Farming)' },
        ],
      },
    ],
    basePrerequisites: [
      'Calculate accurate annual household income across all earning members.',
      'Check validity requirements for the scholarship or scheme requesting the certificate.',
    ],
    preparationSteps: [
      'Keep clear copies of income proof and Smart Family Card ready.',
      'Submit through TN e-Sevai Centre or the official TN e-Sevai portal.',
      'Cooperate with VAO / RI verification if contacted.',
      'Download the digitally signed certificate once approved.',
    ],
    baseWarnings: [
      'Provide truthful income figures — false declarations may result in rejection.',
      'Confirm applicable fee and timeline on the official e-Sevai portal.',
    ],
  },
  {
    id: 'rd-drinking-water',
    serviceName: 'Household Drinking Water Connection',
    category: 'Utilities',
    responsibleOffice: 'Village Panchayat / Municipality Water Supply Wing',
    officialPortalLabel: 'TN RD&PR Portal',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastVerifiedDate: VERIFIED_DATE,
    baseDocuments: [
      {
        id: 'dw-tax',
        name: 'Property tax receipt / ownership or occupancy proof',
        reason: 'Confirms lawful connection to the residence.',
      },
      {
        id: 'dw-address',
        name: 'Accepted address proof copy',
        reason: 'Verifies street and door number.',
      },
      {
        id: 'dw-form',
        name: 'Filled local body water connection request form',
        reason: 'Official request submitted to the water wing.',
      },
    ],
    questions: [
      {
        id: 'dw-q-pipe',
        prompt: 'Does your street already have a local body water pipeline?',
        options: [
          { id: 'opt-pipe-yes', label: 'Yes' },
          {
            id: 'opt-pipe-no',
            label: 'No / Not sure',
            extraPrerequisites: [
              'Confirm pipeline extension feasibility at the Panchayat office or raise a joint request at Gram Sabha.',
            ],
            extraWarnings: [
              'Connections cannot be approved until a distribution pipeline serves your street.',
            ],
          },
        ],
      },
    ],
    basePrerequisites: [
      'Confirm house tax dues are up to date where required by local body rules.',
    ],
    preparationSteps: [
      'Verify street pipeline access with the water supply staff.',
      'Attach tax receipt and address proof to the completed form.',
      'Coordinate the site feasibility check.',
      'Pay officially notified deposit/connection fee ONLY against a numbered receipt.',
    ],
    baseWarnings: [
      'Do not install unauthorized taps without local body approval.',
      'Connection fees and timelines vary — confirm directly at the responsible office.',
    ],
  },
  {
    id: 'rd-mgnrega',
    serviceName: 'MGNREGA Job Card & Work Demand',
    category: 'Employment',
    responsibleOffice: 'Village Panchayat Office & Block Development Office (BDO)',
    officialPortalLabel: 'MGNREGA Official Portal',
    officialPortalUrl: 'https://nrega.nic.in/',
    lastVerifiedDate: VERIFIED_DATE,
    baseDocuments: [
      {
        id: 'mg-res',
        name: 'Rural household residence proof',
        reason: 'Confirms residence within the Village Panchayat limits.',
      },
      {
        id: 'mg-photo',
        name: 'Passport-size photos of adult household applicants',
        reason: 'Affixed to the household Job Card.',
      },
    ],
    questions: [
      {
        id: 'mg-q-card',
        prompt: 'Do you already have an MGNREGA Job Card?',
        options: [
          {
            id: 'opt-jc-yes',
            label: 'Yes, requesting work',
            extraDocuments: [
              {
                id: 'mg-existing',
                name: 'Existing original household Job Card',
                reason: 'Needed to enter the written work demand reference.',
                addedByAnswer: 'Existing Job Card',
              },
            ],
          },
          {
            id: 'opt-jc-no',
            label: 'No, need a new Job Card',
            extraPrerequisites: [
              'Keep bank/post office account passbook ready ONLY when visiting the official Panchayat Office.',
            ],
          },
        ],
      },
    ],
    basePrerequisites: [
      'List all willing adult members of your household accurately.',
      'Remember: applying for a Job Card and demanding work are free.',
    ],
    preparationSteps: [
      'Prepare residence proof and photos of willing adult household members.',
      'Submit the Job Card or written work-demand request at the Village Panchayat Office.',
      'Always collect a dated acknowledgment slip.',
      'Keep your original Job Card safely at home.',
    ],
    baseWarnings: [
      'Never hand your original Job Card permanently to anyone else.',
      'Never enter bank account numbers or OTPs inside Gramvia.',
    ],
  },
];
