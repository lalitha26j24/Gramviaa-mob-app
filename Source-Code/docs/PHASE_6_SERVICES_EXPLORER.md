# Gramvia — Phase 6 Government Services Explorer & Smart Journey

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 6 — Government Services Explorer

## 10 Covered Categories (`src/data/governmentServices.ts`)

1. **Certificates** — Community Certificate, Income Certificate
2. **Revenue Services** — Patta Transfer & Name Change, Encumbrance Certificate (EC)
3. **Agriculture** — Farmer & Agriculture Support Guidance
4. **Education** — First Graduate & Scholarship Guidance
5. **Employment** — MGNREGA Job Card & Work Demand, Employment Exchange Registration
6. **Housing** — Property Tax Name Transfer (House Ownership), Rural Housing Scheme Guidance
7. **Health & Welfare** — Health Insurance & Welfare Pension Guidance
8. **Local Panchayat Services** — Birth & Death Certificate Registration, Gram Sabha Participation & Petitions
9. **Utilities** — Household Drinking Water Connection, Electricity Service Connection / Name Change
10. **Permissions & Registration** — Building Plan Permission

*(16 validated services total; every entry includes overview, eligibility, documents, step-by-step procedure, responsible authority, application method, verified HTTPS official link, honest fees/timelines flags, and FAQs.)*

## Smart Service Journey (`src/data/smartJourneys.ts`)

Problem-first discovery allows citizens to start from real-life problems instead of official service names:
- **Change House Ownership** (*"I want to change my house ownership details"*)
- **College / Scholarship**
- **Build / Extend House**
- **Water Connection**
- **Village Work / MGNREGA**
- **Birth / Death Record**

Interactive clarifying questions dynamically tailor the recommended document checklist and link directly to the matched services in Explorer.

## UI Modes (`src/screens/ServicesScreen.tsx`)

- **Explorer** — Search + 10-category filter + expandable `GovernmentServiceCard`
- **Smart Journey** — Interactive problem-first wizard (`SmartJourneyPanel`)
- **Panchayat Guides** — All 15 Phase 4 validated Panchayat Knowledge Database guides
