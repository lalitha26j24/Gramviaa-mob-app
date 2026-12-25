# Gramvia — Phase 18 Village Development Explorer

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 18 — Village Development Explorer

## Features (`src/components/VillageDevelopmentTool.tsx`, route `/development`)

### 1. Public Development Plans & Sources (`src/data/development.ts`)
7 verified public transparency portal references covering:
- **GPDP / Plans** (`gpdp.nic.in`)
- **eGramSwaraj Panchayat Works & Accounts** (`egramswaraj.gov.in`)
- **TN RD&PR Rural Development Works** (`tnrd.tn.gov.in`)
- **MGNREGA Rural Works & Social Audit** (`nrega.nic.in`)
- **Jal Jeevan Mission — Drinking Water** (`jaljeevanmission.gov.in`)
- **Swachh Bharat Mission — Gramin** (`swachhbharatmission.ddws.gov.in`)
- **PMAY-G Rural Housing** (`pmayg.nic.in`)

### 2. Gram Sabha Companion
- **Meeting Awareness** — clear participation guidance without fabricating local village meeting dates.
- **Question Preparation** — topic-tagged questions saved locally for upcoming Gram Sabha meetings.
- **Citizen Suggestions** — community improvement suggestions stored privately on-device (`AsyncStorage` key `gramvia_gram_sabha_notes_v1`).

## Anti-Fabrication Rule

Zero synthetic rupee budgets, contractor names, completion percentages, or fake meeting dates are displayed. Every source card links directly to the official government transparency portal with `lastVerifiedDate`.
