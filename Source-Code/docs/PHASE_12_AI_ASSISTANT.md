# Gramvia — Phase 12 Gramvia AI Assistant

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 12 — Gramvia AI Assistant

## Architecture (`src/services/aiAssistantService.ts`)

A grounded, bilingual conversational engine that understands English, தமிழ், and Tanglish queries using Gramvia's Phase 8 `smartSearchEngine` and synonym clusters:

- **Intent Detection (`detectAssistantIntent`)** — classifies `greeting`, `service_explain`, `scheme_recommend`, `checklist`, `complaint_help`, `privacy_safety`, `faq`, and `fallback`.
- **Service Explanations** — answers directly from `GOVERNMENT_SERVICES_CATALOG` and `PANCHAYAT_KNOWLEDGE_BASE`.
- **Scheme Recommendations** — surfaces relevant Central and Tamil Nadu welfare schemes from `GOVERNMENT_SCHEMES`.
- **Checklist Generation** — extracts verified document checklists directly into structured reply cards.
- **Verified References** — attaches `https://` official portal links with `lastVerifiedDate`.
- **Read-Aloud Support** — every assistant reply includes a Read / Stop control via `expo-speech`.

## Honesty & Safety Guardrails

- Explicitly states it currently runs on Gramvia's verified offline knowledge engine (no live external LLM API connected yet).
- Zero hallucinated fees, deadlines, eligibility rules, or fake submission statuses.
- Privacy guardrails warn citizens never to share Aadhaar numbers, OTPs, or banking credentials.
