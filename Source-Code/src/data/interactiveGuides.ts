import { InteractiveGuide } from '@/types/interactiveGuides';

const VERIFIED_DATE = '2026-12-24';

const CONFIRM_TIMELINE =
  'Not verified live in this app. Actual processing time depends on verification workload at the responsible office.';
const CONFIRM_FEES =
  'Not verified live in this app. Confirm officially notified fees at your local office or official portal.';
const SAMPLE_DISCLAIMER =
  'Educational sample template only. Replace bracketed placeholders with your own accurate details before submitting through official channels.';

export const INTERACTIVE_GUIDES: InteractiveGuide[] = [
  {
    id: 'guide-house-ownership',
    title: 'Property Tax Name Transfer (House Ownership Change)',
    category: 'Housing & Local Body',
    inSimpleWords:
      'When you buy, receive as a gift, or inherit a house, you need to change the name on the house/property tax record so future receipts officially show you as the owner.',
    whoCanApply:
      'New lawful house owners holding a registered sale/gift/settlement deed, or legal heirs holding valid succession documents.',
    requiredDocuments: [
      'Latest paid Property Tax (house tax) receipt / assessment number',
      'Registered sale deed, gift deed, or settlement deed copy',
      'Updated Patta / Chitta copy (where applicable)',
      'Death certificate and Legal Heir certificate (if inherited)',
      'Applicant photo and accepted address proof',
    ],
    stepByStepProcess: [
      'Clear any unpaid property tax dues on the existing assessment number.',
      'Update land ownership (Patta) through the Revenue Department if not already updated.',
      'Prepare your name-transfer request letter with copies of the deed or legal heir papers.',
      'Submit at your Village Panchayat, Town Panchayat, Municipality, or TN Urban ePay (for urban bodies).',
      'Collect the dated acknowledgment slip or digital receipt.',
      'Check that your updated name appears correctly on the next tax demand/receipt.',
    ],
    whereToApply:
      'Village Panchayat Office (rural) or Town Panchayat / Municipality / Corporation Revenue Wing (urban) — TN Urban ePay where enabled.',
    expectedTimeline: {
      verified: false,
      note: CONFIRM_TIMELINE,
    },
    officialFees: {
      verified: false,
      note: CONFIRM_FEES,
    },
    commonMistakes: [
      'Assuming Patta transfer automatically changes the Property Tax owner name.',
      'Applying while previous property tax arrears are still unpaid.',
      'Paying unreceipted cash instead of collecting an official numbered receipt.',
    ],
    whatHappensNext:
      'The revenue/office clerk checks your ownership proof and assessment dues. Once verified and approved by the competent authority, the assessment register is updated and future receipts display your name.',
    relatedService: {
      name: 'Patta Transfer & Land Record Update',
      authority: 'Taluk Office — Tahsildar (Revenue Department)',
      officialPortalLabel: 'TN Urban ePay Portal',
      officialPortalUrl: 'https://tnurbanepay.tn.gov.in/',
    },
    realLifeScenarios: [
      {
        id: 'sc-purchased',
        title: 'Buying a Resale House',
        situation:
          'You purchased a house in Melur with a registered sale deed and want the house tax receipt in your name.',
        recommendedAction:
          'Keep the EC and registered sale deed ready, apply for Patta transfer, clear any tax arrears, then submit Property Tax name transfer.',
      },
      {
        id: 'sc-inherited',
        title: 'Inheriting a Family Home',
        situation: 'Your father passed away and the house stays in your family under legal heirs.',
        recommendedAction:
          'Obtain the Death Certificate and Legal Heir Certificate first, confirm co-owner consent requirements at the local body office, then apply.',
      },
    ],
    sampleApplication: {
      title: 'Sample Property Tax Name Transfer Request',
      addressedTo: 'The Executive Officer / Panchayat Secretary, [Local Body Name]',
      subject: 'Request for Property Tax Name Transfer — Assessment No. [Assessment No.]',
      bodyLines: [
        'I, [Your Full Name], residing at [Door No., Street, Village/Town], am the lawful owner of the property assessed under No. [Assessment No.] (Ward [Ward No.]).',
        'Ownership changed due to [Sale / Inheritance / Gift Deed] documented under [Document No. & Date].',
        'I have enclosed copies of the latest paid tax receipt and ownership proof, and request that the Property Tax assessment name be updated accordingly.',
        'Sincerely, [Your Name] • Date: [Date]',
      ],
      disclaimer: SAMPLE_DISCLAIMER,
    },
    rejectionReasons: [
      'Pending unpaid property tax balance on the assessment.',
      'Mismatch between deed owner name and applicant identity/address proof.',
      'Missing Legal Heir or Death Certificate in inheritance transfers.',
      'Unclear or incomplete photocopies of the registered deed.',
    ],
    walkthroughSteps: [
      {
        id: 'wk-1',
        title: 'Check Tax Dues',
        instruction:
          'Find the last paid house tax receipt and confirm there are no pending arrears.',
        tip: 'Keep the assessment number written clearly on top of your folder.',
      },
      {
        id: 'wk-2',
        title: 'Confirm Ownership Basis',
        instruction:
          'Keep either your registered deed (sale/gift) or Death + Legal Heir certificates ready.',
      },
      {
        id: 'wk-3',
        title: 'Submit & Collect Receipt',
        instruction:
          'Submit at the designated local body office or official urban portal and keep the acknowledgment.',
        tip: 'Also remember to plan your Electricity (EB) name transfer afterward.',
      },
    ],
    relatedGuideIds: ['guide-drinking-water', 'guide-gram-sabha'],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'guide-community-cert',
    title: 'Community Certificate (TN e-Sevai)',
    category: 'Certificates & Education',
    inSimpleWords:
      'An official certificate from the Tamil Nadu Revenue Department proving your notified community category for admissions, scholarships, and public job applications.',
    whoCanApply:
      'Permanent residents of Tamil Nadu belonging to notified communities eligible for certification after Revenue verification.',
    requiredDocuments: [
      'Applicant passport-size photograph',
      'Accepted address proof',
      'Parent or sibling community certificate (if available)',
      'School Transfer Certificate or birth record showing community entry if requested',
    ],
    stepByStepProcess: [
      'Check spelling of applicant and parent names across school and address documents.',
      'Visit an authorized TN e-Sevai Centre or log into the official TN e-Sevai portal.',
      'Upload clear scans of all supporting documents and complete the declaration.',
      'Save the printed acknowledgment number carefully.',
      'Respond promptly if the VAO or Revenue Inspector requests verification.',
      'Download the digitally signed certificate once officially approved.',
    ],
    whereToApply: 'Authorized Tamil Nadu e-Sevai Centre or online at www.tnesevai.tn.gov.in.',
    expectedTimeline: {
      verified: false,
      note: CONFIRM_TIMELINE,
    },
    officialFees: {
      verified: false,
      note: CONFIRM_FEES,
    },
    commonMistakes: [
      'Uploading blurry or cropped photos of parent certificates.',
      'Ignoring minor spelling differences in initials or surnames.',
      'Losing the acknowledgment number needed to check official status.',
    ],
    whatHappensNext:
      'The application moves through VAO, Revenue Inspector, and Tahsildar verification. When approved, a digitally signed certificate becomes downloadable from the official portal.',
    relatedService: {
      name: 'First Graduate & Scholarship Guidance',
      authority: 'Revenue / Education Departments',
      officialPortalLabel: 'TN e-Sevai Portal',
      officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    },
    realLifeScenarios: [
      {
        id: 'sc-college',
        title: 'First-Time College Admission',
        situation:
          'A Class 12 student needs a digitally signed Community Certificate before counselling.',
        recommendedAction:
          'Apply early through TN e-Sevai using the parent certificate and school records so verification finishes in time.',
      },
      {
        id: 'sc-reissue',
        title: 'Upgrading an Old Paper Copy',
        situation:
          'A family holds a faded handwritten certificate and needs a fresh digital certificate.',
        recommendedAction:
          'Carry the clear old copy plus current address proof when applying for a fresh digitally signed certificate via e-Sevai.',
      },
    ],
    sampleApplication: {
      title: 'Sample Self-Declaration Outline',
      addressedTo: 'The Tahsildar, [Taluk Name] Taluk',
      subject: 'Declaration supporting Community Certificate Application',
      bodyLines: [
        'I, [Parent/Applicant Full Name], residing at [Street, Village, Taluk], solemnly declare that the details submitted with Application No. [Ref No.] are true and correct to the best of my knowledge.',
        'Supporting copies attached: [Parent Certificate / Transfer Certificate / Address Proof].',
        'Signature: [Name] • Date: [Date]',
      ],
      disclaimer: SAMPLE_DISCLAIMER,
    },
    rejectionReasons: [
      'Unreadable or missing supporting certificate from parent/sibling.',
      'Applicant not residing at the declared address during VAO verification.',
      'Mismatch in parent or applicant name across uploaded documents.',
    ],
    walkthroughSteps: [
      {
        id: 'wk-cc-1',
        title: 'Check Name Consistency',
        instruction: 'Compare spelling and initials on your school record and address proof.',
      },
      {
        id: 'wk-cc-2',
        title: 'Apply via TN e-Sevai',
        instruction: 'Submit clear scans at an authorized centre or on the official portal.',
        tip: 'Verify the preview screen line by line before final submission.',
      },
      {
        id: 'wk-cc-3',
        title: 'Save Official Reference',
        instruction: 'Store the acknowledgment number safely to check status officially.',
      },
    ],
    relatedGuideIds: ['guide-mgnrega', 'guide-house-ownership'],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'guide-drinking-water',
    title: 'Household Drinking Water Connection',
    category: 'Utilities & Basic Services',
    inSimpleWords:
      'Explains how eligible households request an official tap water connection from the local Village Panchayat or Municipality instead of risking unauthorized connections.',
    whoCanApply:
      'Owners or lawful occupants of residential premises located along an active local body water distribution line.',
    requiredDocuments: [
      'Latest Property Tax receipt or house ownership/occupancy proof',
      'Accepted address proof',
      'Completed local body water connection request form',
    ],
    stepByStepProcess: [
      'Check at your local body office whether a water supply pipeline runs along your street.',
      'Collect and fill out the official domestic water connection form.',
      'Attach your house tax receipt / occupancy proof and submit it.',
      'Coordinate the technical feasibility inspection with the water wing staff.',
      'Pay notified connection/deposit fees ONLY against an official numbered receipt.',
      'Keep your consumer/connection reference for future maintenance requests.',
    ],
    whereToApply: 'Village Panchayat Office / Town Panchayat / Municipality Water Supply Wing.',
    expectedTimeline: {
      verified: false,
      note: CONFIRM_TIMELINE,
    },
    officialFees: {
      verified: false,
      note: CONFIRM_FEES,
    },
    commonMistakes: [
      'Setting up an unauthorized tap without local body permission.',
      'Forgetting to keep the connection fee receipt.',
      'Reporting leaks without stating the exact street landmark.',
    ],
    whatHappensNext:
      'After site verification confirms pipeline access and official fees are receipted, the local body schedules authorized plumbing connection and records your household in the water register.',
    relatedService: {
      name: 'Panchayat Complaints & Grievances',
      authority: 'Village Panchayat / Local Body Water Wing',
      officialPortalLabel: 'TN RD&PR Portal',
      officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    },
    realLifeScenarios: [
      {
        id: 'sc-new-home',
        title: 'Newly Built House on an Existing Street',
        situation: 'Your family moved into a newly constructed house and needs drinking water.',
        recommendedAction:
          'Ensure house assessment/tax receipt is ready first, then apply with the local water wing.',
      },
      {
        id: 'sc-no-pipe',
        title: 'Street Without Main Pipeline',
        situation: 'A newer lane has no Panchayat water main yet.',
        recommendedAction:
          'Submit a joint written request signed by street residents at the Panchayat Office and raise it during Gram Sabha.',
      },
    ],
    sampleApplication: {
      title: 'Sample Water Connection Request Letter',
      addressedTo: 'The President / Panchayat Secretary, [Village Panchayat Name]',
      subject: 'Request for New Domestic Drinking Water Connection',
      bodyLines: [
        'I, [Your Full Name], residing at [Door No., Street Name, Ward No.], request a domestic drinking water tap connection for my residence.',
        'Property Tax Assessment No.: [Assessment No.]. Copies of tax receipt and address proof are enclosed.',
        'Sincerely, [Your Name] • Date: [Date]',
      ],
      disclaimer: SAMPLE_DISCLAIMER,
    },
    rejectionReasons: [
      'No active distribution pipeline currently available on the street.',
      'Missing proof of lawful ownership or occupancy.',
      'Pending unpaid property tax dues where local rules require clearance.',
    ],
    walkthroughSteps: [
      {
        id: 'wk-dw-1',
        title: 'Verify Pipeline Availability',
        instruction:
          'Confirm with neighbors or the Panchayat office that a supply line reaches your lane.',
      },
      {
        id: 'wk-dw-2',
        title: 'Prepare Proofs',
        instruction: 'Attach latest house tax receipt and address proof to the request form.',
      },
      {
        id: 'wk-dw-3',
        title: 'Track Official Receipt',
        instruction: 'Pay only officially notified amounts and keep your numbered receipt.',
      },
    ],
    relatedGuideIds: ['guide-house-ownership', 'guide-gram-sabha'],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'guide-gram-sabha',
    title: 'Attending & Petitioning in Gram Sabha',
    category: 'Participation & Rights',
    inSimpleWords:
      'Gram Sabha is your village’s open democratic meeting where every adult voter can question public spending, review works, and propose local improvements.',
    whoCanApply:
      'All residents whose names appear on the Village Panchayat electoral roll (no special permission or fee needed).',
    requiredDocuments: [
      'No documents required to attend',
      'Optional written petition or bullet-point notes on local issues',
    ],
    stepByStepProcess: [
      'Check Panchayat notice boards or ward announcements for the scheduled date and venue.',
      'Talk with neighbors about shared needs (water, lighting, roads, drainage).',
      'Write a short, clear petition stating the exact street, ward, and issue.',
      'Arrive on time and sign the attendance register if circulated.',
      'Speak politely during open discussion and request recording in meeting minutes.',
      'Keep a copy of your written petition with date and acknowledgment if available.',
    ],
    whereToApply: 'Held at your Village Panchayat Office or announced public meeting location.',
    expectedTimeline: {
      verified: false,
      note: CONFIRM_TIMELINE,
    },
    officialFees: {
      verified: true,
      note: 'Free — attending, speaking, and submitting local suggestions requires no fee.',
    },
    commonMistakes: [
      'Assuming only elected members may speak at Gram Sabha.',
      'Making verbal requests without keeping a short written copy.',
      'Leaving exact street names or pole numbers out of infrastructure requests.',
    ],
    whatHappensNext:
      'Approved priorities are recorded as Gram Sabha resolutions and considered for Village Panchayat work plans (such as GPDP) or forwarded to the Block Development Office.',
    relatedService: {
      name: 'Panchayat Development Plans (GPDP)',
      authority: 'Village Panchayat & BDO',
      officialPortalLabel: 'eGramSwaraj Portal',
      officialPortalUrl: 'https://egramswaraj.gov.in/',
    },
    realLifeScenarios: [
      {
        id: 'sc-streetlights',
        title: 'Dark Street Junction',
        situation: 'Several streetlights have failed on a school route.',
        recommendedAction:
          'Note pole numbers and submit a brief written petition at Gram Sabha requesting urgent repair resolution.',
      },
      {
        id: 'sc-drainage',
        title: 'Monsoon Waterlogging',
        situation: 'Blocked open drains cause stagnant water after rain.',
        recommendedAction:
          'Present the affected ward location with resident signatures to prioritize desilting in the Panchayat plan.',
      },
    ],
    sampleApplication: {
      title: 'Sample Gram Sabha Petition Note',
      addressedTo: 'The Chairperson, Gram Sabha, [Village Panchayat Name]',
      subject: 'Request to Record [Issue Name] in Gram Sabha Resolution',
      bodyLines: [
        'We, residents of [Street Name / Ward No.], bring to the Gram Sabha’s kind attention the issue of [brief description of problem].',
        'Location/Landmark: [Nearest landmark or pole number].',
        'We kindly request that this matter be recorded in the meeting minutes for appropriate follow-up.',
        'Submitted by: [Resident Name(s)] • Date: [Date]',
      ],
      disclaimer: SAMPLE_DISCLAIMER,
    },
    rejectionReasons: [
      'Issues outside Panchayat jurisdiction (e.g., private disputes or state highway assets).',
      'Missing location details needed for technical assessment.',
    ],
    walkthroughSteps: [
      {
        id: 'wk-gs-1',
        title: 'Check Meeting Notice',
        instruction: 'Note date, time, and venue from the Panchayat Office notice board.',
      },
      {
        id: 'wk-gs-2',
        title: 'Draft Clear Petition',
        instruction: 'Summarize the problem in 3–4 factual lines with exact ward and landmark.',
      },
      {
        id: 'wk-gs-3',
        title: 'Request Resolution Record',
        instruction: 'Ask politely for your suggestion to be noted in the official minutes.',
      },
    ],
    relatedGuideIds: ['guide-mgnrega', 'guide-drinking-water'],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
  {
    id: 'guide-mgnrega',
    title: 'MGNREGA Job Card & Work Demand',
    category: 'Employment & Rural Schemes',
    inSimpleWords:
      'MGNREGA lets eligible rural households apply for a free Job Card at the Village Panchayat and formally request unskilled manual wage work.',
    whoCanApply:
      'Adult members of rural households willing to perform unskilled manual work under current statutory rules.',
    requiredDocuments: [
      'Proof of rural household residence requested by the Panchayat',
      'Passport-size photographs of adult household applicants',
      'Bank or post office account details (submitted ONLY at the official office)',
    ],
    stepByStepProcess: [
      'Submit a Job Card application at your Village Panchayat Office.',
      'Check that all willing adult household members are listed correctly.',
      'Keep the original Job Card safely at home — never hand it over permanently.',
      'Submit a written demand for work stating preferred days and collect a dated receipt.',
      'Track work allocation and wage payments through official Panchayat / MGNREGA portals.',
    ],
    whereToApply: 'Village Panchayat Office & Block Development Office (BDO).',
    expectedTimeline: {
      verified: false,
      note: CONFIRM_TIMELINE,
    },
    officialFees: {
      verified: true,
      note: 'Free — applying for a Job Card and requesting work under MGNREGA requires no fee.',
    },
    commonMistakes: [
      'Leaving your original Job Card permanently with another person.',
      'Asking for work verbally without collecting a dated receipt.',
      'Sharing bank OTPs or PINs with unknown callers or unofficial apps.',
    ],
    whatHappensNext:
      'The Panchayat verifies household details and issues the Job Card. Submitted work demands are logged for rural public works sanctioned under the village plan.',
    relatedService: {
      name: 'Employment Exchange Registration',
      authority: 'Dept. of Employment & Training, TN',
      officialPortalLabel: 'MGNREGA Official Portal',
      officialPortalUrl: 'https://nrega.nic.in/',
    },
    realLifeScenarios: [
      {
        id: 'sc-offseason',
        title: 'Seasonal Farm Gap',
        situation: 'Agricultural labourers need local wage employment between crop seasons.',
        recommendedAction:
          'Submit a dated written work demand using the household Job Card at the Village Panchayat Office.',
      },
    ],
    sampleApplication: {
      title: 'Sample MGNREGA Work Demand Note',
      addressedTo: 'The Panchayat Secretary, [Village Panchayat Name]',
      subject: 'Demand for Work under MGNREGA — Job Card [Ref No.]',
      bodyLines: [
        'I/We, holding household Job Card [Ref No.], residing at [Street/Hamlet], are willing to undertake unskilled manual work under MGNREGA.',
        'Number of willing adult members: [Count]. Preferred start date: [Date].',
        'Please issue a dated acknowledgment receipt.',
        'Applicant Name: [Your Name] • Date: [Date]',
      ],
      disclaimer: SAMPLE_DISCLAIMER,
    },
    rejectionReasons: [
      'Incomplete household residence proof.',
      'Non-rural address outside Village Panchayat jurisdiction.',
      'Duplicate active Job Card already issued for the same household.',
    ],
    walkthroughSteps: [
      {
        id: 'wk-mg-1',
        title: 'Verify Household Card',
        instruction: 'Check whether your family already has a Job Card or needs a new one.',
      },
      {
        id: 'wk-mg-2',
        title: 'Submit Written Demand',
        instruction: 'Hand in your work request and ask for a dated acknowledgment.',
      },
      {
        id: 'wk-mg-3',
        title: 'Protect Your Records',
        instruction: 'Keep your original Job Card and never share bank OTPs.',
      },
    ],
    relatedGuideIds: ['guide-gram-sabha', 'guide-community-cert'],
    sourceType: 'guidance',
    lastVerifiedDate: VERIFIED_DATE,
  },
];
