import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import { OFFLINE_FAQ_PROMPTS } from '@/data/services';
import {
  AssistantIntent,
  AssistantReference,
  AssistantSchemeCard,
  ChatMessage,
} from '@/types/assistant';
import { GovernmentServiceItem } from '@/types/servicesExplorer';
import { normalizeSearchText, runSmartSearch } from '@/utils/smartSearchEngine';

export const AI_ENGINE_STATUS_NOTE =
  'Grounded on Gramvia’s verified offline database (live external AI API is not connected yet — zero invented fees, deadlines, or rules).';

function makeTimestamp(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function detectAssistantIntent(query: string): AssistantIntent {
  const norm = normalizeSearchText(query);

  if (/\b(hi|hello|hey|vanakkam|வணக்கம்|help)\b/.test(norm) && norm.split(' ').length <= 3) {
    return 'greeting';
  }
  if (/(aadhaar|otp|bank|password|pin|privacy|safe|security|ஆதார்|பாதுகாப்பு)/.test(norm)) {
    return 'privacy_safety';
  }
  if (/(checklist|document|documents|proof|papers|ஆவணம்|ஆவணங்கள்|பட்டியல்)/.test(norm)) {
    return 'checklist';
  }
  if (
    /(scheme|schemes|welfare|pension|subsidy|kisan|cmchis|magalir|pudhumai|திட்டம்|நலத்திட்டம்|ஓய்வூதியம்)/.test(
      norm,
    )
  ) {
    return 'scheme_recommend';
  }
  if (
    /(complaint|grievance|report|leak|streetlight|drainage|garbage|புகார்|குறை|தெருவிளக்கு)/.test(
      norm,
    )
  ) {
    return 'complaint_help';
  }
  if (/(account|register|guest|family assistance|submit)/.test(norm)) {
    return 'faq';
  }
  return 'service_explain';
}

function findMatchingService(query: string): GovernmentServiceItem | undefined {
  const results = runSmartSearch(query, { filterType: 'service', limit: 3 });
  if (results.length > 0 && results[0].score >= 40) {
    const rawId = results[0].id.replace(/^srv-/, '');
    const found = GOVERNMENT_SERVICES_CATALOG.find((s) => s.id === rawId);
    if (found) return found;
  }

  const norm = normalizeSearchText(query);
  if (norm.length < 4) return undefined;
  return GOVERNMENT_SERVICES_CATALOG.find(
    (s) => norm.includes(normalizeSearchText(s.name)) || normalizeSearchText(s.name).includes(norm),
  );
}

export function createUserMessage(text: string): ChatMessage {
  return {
    id: `msg-user-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    role: 'user',
    text: text.trim(),
    timestamp: makeTimestamp(),
  };
}

function findMatchingSchemes(query: string): AssistantSchemeCard[] {
  const norm = normalizeSearchText(query);
  const direct = GOVERNMENT_SCHEMES.filter((scheme) => {
    const hay = normalizeSearchText(
      [
        scheme.name,
        scheme.department,
        scheme.category,
        scheme.summary,
        ...scheme.eligibilityTags,
      ].join(' '),
    );
    return (
      hay.includes(norm) ||
      norm
        .split(' ')
        .filter((t) => t.length >= 3)
        .some((token) => hay.includes(token))
    );
  });

  const pool = direct.length > 0 ? direct : GOVERNMENT_SCHEMES.slice(0, 3);
  return pool.slice(0, 3).map((s) => ({
    id: s.id,
    name: s.name,
    levelLabel: s.level === 'central' ? 'Central Govt.' : 'Tamil Nadu',
    summary: s.summary,
    officialUrl: s.officialApplicationUrl,
  }));
}

export function generateWelcomeMessage(): ChatMessage {
  return {
    id: 'msg-welcome',
    role: 'assistant',
    intent: 'greeting',
    title: 'Namaskaram / Vanakkam — I am Gramvia Assistant',
    text: 'Ask me in English or தமிழ் about Tamil Nadu government services, welfare schemes, required documents checklists, or Gram Sabha participation.',
    references: [
      {
        label: 'TN Rural Development & Panchayat Raj',
        url: 'https://www.tnrd.tn.gov.in/',
        lastVerifiedDate: '2026-12-24',
      },
      {
        label: 'TN e-Sevai Portal',
        url: 'https://www.tnesevai.tn.gov.in/',
        lastVerifiedDate: '2026-12-24',
      },
    ],
    timestamp: makeTimestamp(),
    sourceNote: AI_ENGINE_STATUS_NOTE,
  };
}

export function generateAssistantReply(userQuery: string): ChatMessage {
  const trimmed = userQuery.trim();
  const intent = detectAssistantIntent(trimmed);
  const now = makeTimestamp();
  const msgId = `msg-ai-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  // Exact FAQ match takes priority when citizen taps a known question
  const exactFaq = OFFLINE_FAQ_PROMPTS.find(
    (faq) => normalizeSearchText(faq.question) === normalizeSearchText(trimmed),
  );
  if (exactFaq) {
    return {
      id: msgId,
      role: 'assistant',
      intent: 'faq',
      title: exactFaq.question,
      text: exactFaq.answer,
      timestamp: now,
      sourceNote: 'Verified Offline FAQ • General Guidance',
    };
  }

  if (intent === 'greeting') {
    return {
      id: msgId,
      role: 'assistant',
      intent: 'greeting',
      title: 'How can I help you today?',
      text: 'Try asking: “Documents for house ownership transfer”, “Schemes for farmers”, “How to attend Gram Sabha?”, or “வீட்டு வரி பெயர் மாற்றம்”.',
      timestamp: now,
      sourceNote: AI_ENGINE_STATUS_NOTE,
    };
  }

  if (intent === 'privacy_safety') {
    return {
      id: msgId,
      role: 'assistant',
      intent: 'privacy_safety',
      title: 'Privacy & Safety Guidance',
      text: 'Gramvia does not ask for or store Aadhaar numbers, OTPs, or banking credentials. Never share OTP codes or bank PINs with unknown callers or unofficial apps. Enter sensitive details only inside verified official government portals or authorized offices.',
      references: [
        {
          label: 'Tamil Nadu Government Portal',
          url: 'https://www.tn.gov.in/',
          lastVerifiedDate: '2026-12-24',
        },
      ],
      timestamp: now,
      sourceNote: 'Gramvia Privacy Standard',
    };
  }

  if (intent === 'scheme_recommend') {
    const schemes = findMatchingSchemes(trimmed);
    const matchingSchemeDocs = GOVERNMENT_SCHEMES.find(
      (s) => s.id === schemes[0]?.id,
    )?.requiredDocuments;
    const refs: AssistantReference[] = schemes.map((s) => ({
      label: s.name,
      url: s.officialUrl,
      lastVerifiedDate: '2026-12-24',
    }));

    return {
      id: msgId,
      role: 'assistant',
      intent: 'scheme_recommend',
      title: 'Recommended Welfare Schemes',
      text: 'Here are relevant Central and Tamil Nadu schemes from Gramvia’s verified catalog. Actual eligibility, benefit amounts, and deadlines are decided strictly by the official department.',
      schemes,
      checklist: matchingSchemeDocs,
      references: refs,
      timestamp: now,
      sourceNote: 'Scheme Suggestions • Verify Officially',
    };
  }

  if (intent === 'complaint_help') {
    return {
      id: msgId,
      role: 'assistant',
      intent: 'complaint_help',
      title: 'Preparing a Local Panchayat Complaint',
      text: 'To raise a water, streetlight, road, or drainage complaint, prepare clear factual details and submit through your Village Panchayat Office, Block Development Office, or the official Tamil Nadu CM Helpline portal. Remember: drafts inside Gramvia are NOT automatically submitted.',
      checklist: [
        'Exact street name, ward number, or pole number',
        'Nearest clear landmark',
        'Date the issue was first noticed',
        'Optional clear photo (taken safely)',
        'Do NOT include Aadhaar, OTP, or bank details',
      ],
      references: [
        {
          label: 'TN CM Helpline Portal',
          url: 'https://cmhelpline.tnega.org/',
          lastVerifiedDate: '2026-12-24',
        },
        {
          label: 'TN RD&PR Portal',
          url: 'https://www.tnrd.tn.gov.in/',
          lastVerifiedDate: '2026-12-24',
        },
      ],
      timestamp: now,
      sourceNote: 'Civic Grievance Guidance',
    };
  }

  // Try matching a specific service (for service explanations & checklists)
  const matchedService = findMatchingService(trimmed);
  if (matchedService) {
    return {
      id: msgId,
      role: 'assistant',
      intent: intent === 'checklist' ? 'checklist' : 'service_explain',
      title: matchedService.name,
      text: `${matchedService.overview} Responsible authority: ${matchedService.responsibleAuthority}. Application method: ${matchedService.applicationMethod}.`,
      checklist: matchedService.documents,
      references: [
        {
          label: matchedService.officialApplicationLabel,
          url: matchedService.officialApplicationUrl,
          lastVerifiedDate: matchedService.lastVerifiedDate,
        },
      ],
      timestamp: now,
      sourceNote: `Verified Service Reference (${matchedService.lastVerifiedDate}) • Fees & timelines: confirm officially`,
    };
  }

  // Try Panchayat Knowledge Database match via Smart Search
  const guideMatches = runSmartSearch(trimmed, { filterType: 'guide', limit: 2 });
  if (guideMatches.length > 0 && guideMatches[0].score >= 40) {
    const knowledge = PANCHAYAT_KNOWLEDGE_BASE.find((k) => guideMatches[0].id.endsWith(k.id));
    if (knowledge) {
      return {
        id: msgId,
        role: 'assistant',
        intent: intent === 'checklist' ? 'checklist' : 'service_explain',
        title: knowledge.topicName,
        text: `${knowledge.simpleExplanation} Office: ${knowledge.responsibleOffice}.`,
        checklist: knowledge.requiredDocuments,
        references: knowledge.officialReferenceLinks.map((ref) => ({
          label: ref.label,
          url: ref.url,
          lastVerifiedDate: knowledge.lastVerifiedDate,
        })),
        timestamp: now,
        sourceNote: `Panchayat Knowledge DB (${knowledge.lastVerifiedDate})`,
      };
    }
  }

  // Honest fallback — never hallucinate government procedures
  return {
    id: msgId,
    role: 'assistant',
    intent: 'fallback',
    title: 'I want to give you verified information only',
    text: `I could not find an exact verified match for “${trimmed}” in Gramvia’s offline database. Try asking about Community Certificate, Income Certificate, Property Tax, House Ownership, Drinking Water, Gram Sabha, MGNREGA, or farmer schemes.`,
    references: [
      {
        label: 'Tamil Nadu Government Portal',
        url: 'https://www.tn.gov.in/',
        lastVerifiedDate: '2026-12-24',
      },
      {
        label: 'TN e-Sevai Portal',
        url: 'https://www.tnesevai.tn.gov.in/',
        lastVerifiedDate: '2026-12-24',
      },
    ],
    timestamp: now,
    sourceNote: AI_ENGINE_STATUS_NOTE,
  };
}
