# Gramvia — Phase 10 Application Preparation

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 10 — Application Preparation

## Features (`src/components/ApplicationPreparationTool.tsx`, route `/prepare`)

- **Application Letter Generator** (`src/data/letterTemplates.ts`):
  - Property Tax Name Transfer
  - Domestic Drinking Water Connection
  - Gram Sabha Priority Proposal
- **Complaint Letter Generator**:
  - Water Supply / Pipeline Leak
  - Streetlight Repair Complaint
  - Sanitation / Drainage Blockage
- **Editable Template Body** — auto-filled from citizen inputs, freely editable at any time, with one-tap **Reset Template**.
- **Personal Preparation Notes** — included in saved drafts, printable summaries, and PDF exports.
- **Printable Summary Preview** — clean formatted text preview with document reminder checklist and disclaimer.
- **Print & PDF Export** (`src/utils/applicationPreparation.ts`) — HTML-escaped templates rendered via `expo-print` and shared via `expo-sharing`.
- **On-Device Saved Drafts** — persisted locally via `AsyncStorage` (`gramvia_prepared_letters_v1`).

## Safety & Honesty Rules

- Every draft, printable summary, and exported PDF displays the preparation-only disclaimer: Gramvia never submits official applications or complaints.
- Inputs never ask for Aadhaar numbers, OTPs, or banking credentials.
