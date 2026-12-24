# Gramvia — Phase 4 Panchayat Knowledge Database & Source Verification

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 4 — Panchayat Knowledge Database and Source Verification

## 15 Validated Panchayat Subjects (`src/data/panchayatKnowledge.ts`)

1. Gram Sabha and Citizen Participation
2. Birth and Death Registration
3. Property Tax
4. Drinking Water Connection
5. Sanitation and Drainage
6. Building Permission
7. MGNREGA Rural Employment
8. Government Welfare Schemes
9. Panchayat Complaints and Grievances
10. Village Development
11. Local Government Responsibilities
12. Citizen Rights in Local Governance
13. Local Certificates and Permissions
14. Public Infrastructure Maintenance
15. Panchayat Development Plans (GPDP)

## Required Fields on Every Guide

- `topicName`
- `simpleExplanation`
- `eligibility`
- `requiredDocuments`
- `applicationProcedure`
- `responsibleOffice`
- `officialFees` (`verified: boolean` + honest `note`)
- `expectedTimelines` (`verified: boolean` + honest `note`)
- `commonMistakes`
- `officialReferenceLinks` (`https://` official portals only)
- `lastVerifiedDate` (`YYYY-MM-DD`) + `sourceVerification` metadata

## Validation & Content Expiry (`src/utils/knowledgeValidation.ts`)

- `validateKnowledgeDatabase()` checks required fields, duplicate IDs, `https://` reference URLs, valid ISO dates, and positive review cycles.
- `getContentFreshness()` calculates days since verification against each entry's `reviewCycleDays` (default 90 days):
  - **Source Referenced** — fresh within cycle
  - **Guidance — Confirm Locally** — local fee/timeline specifics vary by local body
  - **Review Soon** — within 15 days of review cycle expiry
  - **Review Overdue** — past review cycle expiry (displays prominent warning callout)
  - **Date Invalid** — missing/malformed ISO date

## Anti-Fabrication Commitment

Fees and timelines that vary by local body or government order are explicitly marked `"Confirm Locally"` — no synthetic rupee fees or invented processing deadlines are shown.
