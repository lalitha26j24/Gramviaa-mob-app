import { PanchayatKnowledgeEntry } from '@/types/knowledge';

const REVIEW_DATE = '2026-12-24';

const UNVERIFIED_FEE_NOTE =
  'Not verified live in this app. Fees may vary by local body or government order — confirm at the responsible office or official portal.';

const UNVERIFIED_TIMELINE_NOTE =
  'Not verified live in this app. Processing timelines depend on verification load and local body — confirm at the responsible office or official portal.';

export const PANCHAYAT_KNOWLEDGE_BASE: PanchayatKnowledgeEntry[] = [
  {
    id: 'gram-sabha-participation',
    topicName: 'Gram Sabha and Citizen Participation',
    category: 'participation_rights',
    simpleExplanation:
      'Gram Sabha is the open meeting of all registered voters in a Village Panchayat. Citizens can review village spending, ask questions about works, and suggest local priorities.',
    eligibility:
      'All adults whose names appear in the Village Panchayat electoral roll are members of the Gram Sabha.',
    requiredDocuments: [
      'No documents required to attend as a resident voter',
      'Optional written questions or petitions on village issues',
      'Optional voter ID reference if verification is requested',
    ],
    applicationProcedure: [
      'Watch for Gram Sabha notice posters at the Panchayat Office, ward notice boards, or public announcements.',
      'List the village needs you want to raise (water, streetlights, roads, drainage, sanitation).',
      'Attend the meeting on time and sign the attendance register if provided.',
      'Present your suggestions clearly and request a written record in the meeting minutes (resolutions).',
    ],
    responsibleOffice: 'Village Panchayat Office (President & Panchayat Secretary)',
    officialFees: {
      verified: true,
      note: 'Free — there is no fee to attend or speak in a Gram Sabha meeting.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Assuming only Panchayat ward members can attend the meeting.',
      'Raising verbal requests without noting them down for the meeting minutes.',
      'Missing the meeting notice because notices are posted locally in advance.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
        department: 'RD&PR, Tamil Nadu',
      },
      {
        label: 'eGramSwaraj Portal',
        url: 'https://egramswaraj.gov.in/',
        sourceType: 'official',
        department: 'Ministry of Panchayati Raj',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'birth-death-registration',
    topicName: 'Birth and Death Registration',
    category: 'certificates_taxes',
    simpleExplanation:
      'Every birth and death must be registered with the local Registrar so families can obtain official certificates needed for school admission, passports, pensions, and property succession.',
    eligibility:
      'Parents, family members, or authorized informants for any birth or death occurring within the local body jurisdiction.',
    requiredDocuments: [
      'Hospital discharge summary or medical certificate (if institutional)',
      'Exact date, time, and place of birth or death',
      'Parents or informant identity details requested by the Registrar',
      'Additional documents prescribed for delayed registration (confirm locally)',
    ],
    applicationProcedure: [
      'Check whether the hospital already submitted the birth or death event to the Civil Registration System.',
      'If it occurred at home or needs follow-up, notify the local Registrar (Village Panchayat / Municipality / Corporation).',
      'Verify spelling of names, parent names, and dates carefully before final certificate generation.',
      'Download or request the official certificate through CRSTN or your local body office.',
    ],
    responsibleOffice:
      'Local Registrar of Births & Deaths (Village Panchayat / Town Panchayat / Municipality / Corporation)',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Delaying registration past the standard reporting window without checking late-registration rules.',
      'Leaving spelling errors in parent or child names during initial entry.',
      'Assuming a hospital slip alone replaces the official registered certificate.',
    ],
    officialReferenceLinks: [
      {
        label: 'Civil Registration System — Tamil Nadu (CRSTN)',
        url: 'https://www.crstn.org/',
        sourceType: 'official',
        department: 'Public Health & Preventive Medicine, TN',
      },
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'property-tax',
    topicName: 'Property Tax',
    category: 'certificates_taxes',
    simpleExplanation:
      'Property tax (house tax) is paid by property owners to their Village Panchayat, Town Panchayat, or Municipality to fund local roads, lighting, water, and sanitation services.',
    eligibility:
      'Owners of residential, commercial, or assessed buildings located within the local body limits.',
    requiredDocuments: [
      'Existing property tax assessment number or previous receipt',
      'Building ownership proof (for new assessment or name transfer)',
      'Approved building plan details if requested for new assessment',
    ],
    applicationProcedure: [
      'Keep your existing assessment number or last paid tax receipt ready.',
      'Check the current tax demand at the Panchayat Office or the applicable official Tamil Nadu online payment portal.',
      'Pay only at authorized counters or official government portals.',
      'Save the stamped receipt or digital payment acknowledgment for your records.',
    ],
    responsibleOffice: 'Village Panchayat Office / Town Panchayat / Municipality Revenue Wing',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Paying cash without collecting an official numbered receipt.',
      'Not updating ownership details (name transfer) after buying or inheriting a house.',
      'Using unofficial third-party links instead of official government portals.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN Urban ePay Portal (Urban Local Bodies)',
        url: 'https://tnurbanepay.tn.gov.in/',
        sourceType: 'official',
        department: 'Commissioner of Municipal Administration, TN',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'drinking-water-connection',
    topicName: 'Drinking Water Connection',
    category: 'basic_services',
    simpleExplanation:
      'Citizens living within a local body can apply for a household drinking water tap connection or report supply disruptions and pipeline leaks to the local water wing.',
    eligibility:
      'Owners or lawful occupants of residential or eligible premises inside the local body water supply area.',
    requiredDocuments: [
      'Property tax receipt or house ownership/occupancy proof',
      'Address proof accepted by the local body',
      'Filled water connection request form (issued by local office)',
    ],
    applicationProcedure: [
      'Confirm whether your street has an active distribution pipeline.',
      'Obtain and submit the water connection application at the Panchayat / local body office.',
      'Cooperate with the technical inspection of distance and pipeline feasibility.',
      'Pay any officially notified deposit/connection fee only against an official receipt.',
    ],
    responsibleOffice: 'Village Panchayat Office / Local Body Water Supply Wing',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Installing unauthorized connections without local body approval.',
      'Ignoring minor pipeline leaks that contaminate drinking water.',
      'Forgetting to keep the payment receipt for future service requests.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'sanitation-and-drainage',
    topicName: 'Sanitation and Drainage',
    category: 'basic_services',
    simpleExplanation:
      'Local bodies manage household waste collection, street cleaning, public toilets, and stormwater/wastewater drainage to keep villages clean and prevent disease.',
    eligibility:
      'All residents, households, and establishments within the Village Panchayat or urban local body.',
    requiredDocuments: [
      'No documents required for daily waste collection requests or general complaints',
      'Location landmark, street/ward name, and optional photo for drainage blockage reports',
    ],
    applicationProcedure: [
      'Separate wet (biodegradable) and dry waste as guided by your local sanitation workers.',
      'Note the exact street, ward, and landmark for blocked drains or uncollected garbage.',
      'Report the issue to the Panchayat Secretary, ward member, or official grievance helpline.',
      'Follow up if stagnant water creates a health hazard and escalate through official channels.',
    ],
    responsibleOffice: 'Village Panchayat Sanitation Wing / Local Body Health Officer',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Dumping plastic or construction debris inside open drains.',
      'Mixing hazardous waste with compostable kitchen waste.',
      'Submitting complaints without a clear street name or landmark.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN CM Helpline Portal',
        url: 'https://cmhelpline.tnega.org/',
        sourceType: 'official',
        department: 'Government of Tamil Nadu',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'building-permission',
    topicName: 'Building Permission',
    category: 'certificates_taxes',
    simpleExplanation:
      'Before constructing a new house or making major structural extensions, owners must check applicable building plan approval rules with the Panchayat or planning authority.',
    eligibility:
      'Landowners proposing new construction, reconstruction, or regulated extension within the local body limits.',
    requiredDocuments: [
      'Land ownership documents (Patta / sale deed as applicable)',
      'Proposed building plan drawing prepared by a qualified professional where required',
      'Encumbrance Certificate (EC) or survey sketch if requested',
      'Site photos or NOCs applicable to specific land categories',
    ],
    applicationProcedure: [
      'Confirm whether your plot requires Village Panchayat approval, single-window portal approval, or DTCP/planning clearance.',
      'Prepare accurate site measurements and building plan drawings before starting work.',
      'Submit the application through the official authorized portal or designated office.',
      'Keep the signed approval order safely — banks and utility connections may request it.',
    ],
    responsibleOffice:
      'Village Panchayat / Block Development Office / Directorate of Town and Country Planning (as applicable)',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Starting foundation work before checking whether formal plan approval is required.',
      'Building outside approved plot boundaries or road setback rules.',
      'Relying solely on verbal assurance instead of a written approval order.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'mgnrega-employment',
    topicName: 'MGNREGA Rural Employment',
    category: 'schemes_planning',
    simpleExplanation:
      'MGNREGA provides guaranteed wage employment for unskilled manual work to eligible rural households through the Village Panchayat and Block Development Office.',
    eligibility:
      'Adult members of rural households willing to do unskilled manual work, subject to current statutory rules under the Act.',
    requiredDocuments: [
      'Proof of rural household residence as requested by the Panchayat',
      'Passport-size photographs of adult household applicants',
      'Bank or post office account details (entered ONLY at the official office — never in Gramvia)',
    ],
    applicationProcedure: [
      'Apply for a Job Card at your Village Panchayat Office if your household does not have one.',
      'Verify that all willing adult household members are listed correctly on the Job Card.',
      'Submit a written demand for work to the Panchayat Office and collect a dated receipt.',
      'Keep your Job Card safely and verify attendance/muster roll entries against official records.',
    ],
    responsibleOffice: 'Village Panchayat Office & Block Development Office (BDO)',
    officialFees: {
      verified: true,
      note: 'Free — applying for a Job Card and demanding work under MGNREGA requires no fee.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Handing your original Job Card permanently to someone else.',
      'Requesting work only verbally without collecting a dated acknowledgment.',
      'Sharing sensitive bank or OTP details with unofficial callers or apps.',
    ],
    officialReferenceLinks: [
      {
        label: 'MGNREGA Official Portal (Govt. of India)',
        url: 'https://nrega.nic.in/',
        sourceType: 'official',
        department: 'Ministry of Rural Development',
      },
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'India (Central Act — implemented in Tamil Nadu)',
    },
  },
  {
    id: 'government-welfare-schemes',
    topicName: 'Government Welfare Schemes',
    category: 'schemes_planning',
    simpleExplanation:
      'State and central welfare schemes support farmers, women, students, senior citizens, persons with disabilities, and low-income families with pensions, housing, education, or livelihood aid.',
    eligibility:
      'Varies by scheme (age, income, occupation, household status, or category). Always check the current official government order.',
    requiredDocuments: [
      'Smart Family Card (Ration Card) if required by the scheme',
      'Relevant income, community, age, or disability certificate',
      'Applicant photograph and active bank account details submitted ONLY on official portals/offices',
    ],
    applicationProcedure: [
      'Identify the official department running the scheme (Social Welfare, Agriculture, Education, Revenue, or Rural Development).',
      'Verify current eligibility rules directly on the official portal or at your nearest TN e-Sevai Centre.',
      'Gather accurate certificates matching your name across documents.',
      'Submit through the authorized portal or office and save the official acknowledgment number.',
    ],
    responsibleOffice:
      'Concerned State/Central Department / TN e-Sevai Centre / BDO / Taluk Office',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Trusting unverified social media messages claiming instant cash benefits.',
      'Paying middlemen when official applications can be submitted directly at e-Sevai or department offices.',
      'Submitting mismatched spellings of names across certificates.',
    ],
    officialReferenceLinks: [
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN e-Sevai Portal',
        url: 'https://www.tnesevai.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'panchayat-complaints',
    topicName: 'Panchayat Complaints and Grievances',
    category: 'complaints',
    simpleExplanation:
      'Citizens can formally raise complaints about drinking water, broken streetlights, poor roads, uncollected waste, or delayed local services through the Panchayat Office or official state grievance portals.',
    eligibility: 'Any resident or affected citizen within the local body area.',
    requiredDocuments: [
      'Clear written description of the problem and exact street/ward landmark',
      'Date noticed and optional clear photograph of the issue',
      'Previous acknowledgment number if following up on a delayed complaint',
    ],
    applicationProcedure: [
      'Prepare a concise factual complaint stating what happened, where, and since when.',
      'Submit it at the Village Panchayat Office and ask for a signed/dated acknowledgment if possible.',
      'For unresolved issues, escalate through the Block Development Office or the official Tamil Nadu CM Helpline portal.',
      'Keep your official ticket/acknowledgment number safely to follow up.',
    ],
    responsibleOffice: 'Village Panchayat Office / BDO / District Collectorate Grievance Cell',
    officialFees: {
      verified: true,
      note: 'Free — filing a civic grievance does not require an application fee.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Submitting vague complaints without specifying the street, ward, or landmark.',
      'Sharing private OTPs, Aadhaar numbers, or passwords inside complaint descriptions.',
      'Expecting Gramvia drafts to count as official submissions without filing on the official channel.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN CM Helpline Portal',
        url: 'https://cmhelpline.tnega.org/',
        sourceType: 'official',
      },
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'village-development',
    topicName: 'Village Development',
    category: 'schemes_planning',
    simpleExplanation:
      'Village development covers planned improvements to roads, water systems, schools, Anganwadis, streetlights, livelihood infrastructure, and environmental protection funded through Panchayat, state, and central budgets.',
    eligibility:
      'All residents can observe public works, share priorities in Gram Sabha, and seek publicly disclosed work details.',
    requiredDocuments: [
      'No documents required to attend development discussions in Gram Sabha',
      'Written proposal notes when suggesting a new street or community work',
    ],
    applicationProcedure: [
      'Identify priority needs affecting multiple households in your street or hamlet.',
      'Propose the work during Gram Sabha so it can be discussed for inclusion in the annual plan.',
      'Check public work boards or official portals like eGramSwaraj for sanctioned work details.',
      'Report visibly incomplete or damaged public works through official grievance channels.',
    ],
    responsibleOffice: 'Village Panchayat Office & Panchayat Union (BDO)',
    officialFees: {
      verified: true,
      note: 'Free — citizen participation in village development planning has no fee.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Waiting until the end of the financial year to suggest urgent ward priorities.',
      'Not checking sanctioned work details on the eGramSwaraj public portal.',
      'Assuming every village improvement requires paying a private intermediary.',
    ],
    officialReferenceLinks: [
      {
        label: 'eGramSwaraj Portal',
        url: 'https://egramswaraj.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'local-government-responsibilities',
    topicName: 'Local Government Responsibilities',
    category: 'participation_rights',
    simpleExplanation:
      'Local self-government works in three rural tiers (Village Panchayat, Panchayat Union/Block, District Panchayat) alongside urban bodies (Town Panchayat, Municipality, Corporation). Knowing which tier handles an issue saves time.',
    eligibility: 'Informational civic guide for all citizens in Tamil Nadu.',
    requiredDocuments: ['No documents required — general civic knowledge guide'],
    applicationProcedure: [
      'Contact the Village Panchayat for street lights, local water, sanitation, village roads, and Gram Sabha matters.',
      'Contact the Block Development Office (Panchayat Union) for inter-village works, MGNREGA supervision, and rural schemes.',
      'Contact the VAO or Taluk Office (Revenue Department) for community, income, nativity, and land-related records.',
      'Use official portals when services are delivered digitally through TN e-Sevai.',
    ],
    responsibleOffice: 'Village Panchayat / Block Development Office / Taluk Office (by subject)',
    officialFees: {
      verified: true,
      note: 'Free — informational reference guide.',
    },
    expectedTimelines: {
      verified: true,
      note: 'Immediate offline reading; service-specific timelines vary by office.',
    },
    commonMistakes: [
      'Visiting the Taluk Office for Panchayat streetlight complaints (or vice versa).',
      'Confusing elected Panchayat representatives with Revenue Department officials like the VAO.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'citizen-rights',
    topicName: 'Citizen Rights in Local Governance',
    category: 'participation_rights',
    simpleExplanation:
      'Every citizen has the right to participate in Gram Sabha, access basic public services without discrimination, receive official receipts for fees paid, and request public information under applicable transparency laws.',
    eligibility:
      'All citizens; Gram Sabha voting/participation requires enrollment in the village voter list.',
    requiredDocuments: [
      'No documents required to know or assert basic civic rights',
      'Written application only when filing a formal grievance or public information request',
    ],
    applicationProcedure: [
      'Always request a numbered official receipt whenever paying any government tax or fee.',
      'Ask for an acknowledgment number or date stamp when submitting formal applications.',
      'Use Gram Sabha meetings to review village budgets and completed works openly.',
      'Escalate unfair delays or denial of public information through authorized official channels.',
    ],
    responsibleOffice: 'Village Panchayat Office / Appellate Authorities / District Administration',
    officialFees: {
      verified: true,
      note: 'Free to access this rights guide (formal RTI or statutory requests follow officially notified fees).',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Paying unreceipted amounts for services or certificates.',
      'Fearing to ask polite questions about public works in Gram Sabha.',
      'Sharing confidential IDs/OTPs with unauthorized agents.',
    ],
    officialReferenceLinks: [
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN CM Helpline Portal',
        url: 'https://cmhelpline.tnega.org/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'local-certificates-permissions',
    topicName: 'Local Certificates and Permissions',
    category: 'certificates_taxes',
    simpleExplanation:
      'Common citizen certificates (community, income, nativity, first graduate, residence) and local permissions are handled either via Revenue Department / TN e-Sevai or your local body depending on the certificate type.',
    eligibility: 'Residents meeting the eligibility criteria defined by the issuing department.',
    requiredDocuments: [
      'Applicant photograph',
      'Proof of address accepted by the issuing portal',
      'Supporting proof specific to the certificate (e.g., parent certificate, income proof)',
    ],
    applicationProcedure: [
      'Check the exact issuing department (Revenue/e-Sevai vs. Village Panchayat/Municipality).',
      'Review the official checklist before visiting the e-Sevai Centre to avoid repeat trips.',
      'Verify every spelling on the draft preview before final submission.',
      'Collect the official acknowledgment number to check verified status on the official portal.',
    ],
    responsibleOffice: 'TN e-Sevai Centre / VAO / Taluk Office / Local Body (by certificate)',
    officialFees: {
      verified: false,
      note: UNVERIFIED_FEE_NOTE,
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Carrying unclear or cropped copies of supporting proofs.',
      'Ignoring minor spelling differences between school records and address proofs.',
      'Losing the official application acknowledgment slip.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN e-Sevai Portal',
        url: 'https://www.tnesevai.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'public-infrastructure',
    topicName: 'Public Infrastructure Maintenance',
    category: 'basic_services',
    simpleExplanation:
      'Public infrastructure includes village roads, culverts, streetlights, overhead water tanks, community halls, bus shelters, and public parks maintained by local bodies or state departments.',
    eligibility:
      'All residents may report damaged, unsafe, or non-functioning public infrastructure.',
    requiredDocuments: [
      'Exact location/landmark (e.g., pole number or street junction)',
      'Brief description of safety risk or service outage',
      'Optional clear photo taken safely from a distance',
    ],
    applicationProcedure: [
      'Confirm whether the asset belongs to the Village Panchayat or a state department (e.g., highways/electricity).',
      'Note identifying details such as streetlight pole number or nearest building.',
      'Report the defect to the local office or official state grievance portal.',
      'Highlight urgent safety hazards (fallen wires, open manholes) to emergency authorities immediately.',
    ],
    responsibleOffice: 'Village Panchayat / Municipality / Concerned Engineering Department',
    officialFees: {
      verified: true,
      note: 'Free — reporting damaged public infrastructure requires no fee.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Leaving streetlight pole numbers or exact road junctions out of the report.',
      'Attempting to repair live electrical poles or public pipelines privately.',
    ],
    officialReferenceLinks: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        sourceType: 'official',
      },
      {
        label: 'TN CM Helpline Portal',
        url: 'https://cmhelpline.tnega.org/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'needs_review',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'Tamil Nadu, India',
    },
  },
  {
    id: 'panchayat-development-plans',
    topicName: 'Panchayat Development Plans (GPDP)',
    category: 'schemes_planning',
    simpleExplanation:
      'The Gram Panchayat Development Plan (GPDP) is the annual local plan prepared by each Village Panchayat with citizen participation to prioritize water, sanitation, roads, education, health, and livelihoods.',
    eligibility:
      'All Gram Sabha members and residents can contribute ideas and review the village development plan.',
    requiredDocuments: [
      'No documents required to view publicly disclosed plans',
      'Optional community priority notes prepared for Gram Sabha',
    ],
    applicationProcedure: [
      'Check Gram Sabha schedules for annual planning meetings (People’s Plan Campaign).',
      'Discuss shared village priorities with neighbors across all wards before the meeting.',
      'Attend Gram Sabha and request inclusion of critical basic-needs works in the plan.',
      'Review approved annual plans publicly published on the official GPDP / eGramSwaraj portals.',
    ],
    responsibleOffice: 'Village Panchayat Office & Block Development Office',
    officialFees: {
      verified: true,
      note: 'Free — viewing and participating in GPDP planning has no fee.',
    },
    expectedTimelines: {
      verified: false,
      note: UNVERIFIED_TIMELINE_NOTE,
    },
    commonMistakes: [
      'Missing the annual planning Gram Sabha and trying to add major works afterward.',
      'Focusing only on one street instead of inclusive village-wide basic needs.',
    ],
    officialReferenceLinks: [
      {
        label: 'GPDP Official Portal (Govt. of India)',
        url: 'https://gpdp.nic.in/',
        sourceType: 'official',
        department: 'Ministry of Panchayati Raj',
      },
      {
        label: 'eGramSwaraj Portal',
        url: 'https://egramswaraj.gov.in/',
        sourceType: 'official',
      },
    ],
    lastVerifiedDate: REVIEW_DATE,
    sourceVerification: {
      sourceType: 'guidance',
      verificationStatus: 'verified',
      verifiedBy: 'Official Portal Reference Review',
      lastVerifiedDate: REVIEW_DATE,
      reviewCycleDays: 90,
      jurisdiction: 'India (Implemented by Tamil Nadu Village Panchayats)',
    },
  },
];
