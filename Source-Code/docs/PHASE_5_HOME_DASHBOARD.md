# Gramvia — Phase 5 Intelligent Home Dashboard

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 5 — Intelligent Home Dashboard

## Dashboard Sections (`src/screens/HomeScreen.tsx`)

1. **Welcome Section** (`DashboardWelcomeCard`) — Personalized greeting (name when local profile exists, else Guest Access), active local body, offline-ready badge.
2. **Universal Search** (`UniversalSearchBar` + `src/utils/universalSearch.ts`) — Searches offline across Panchayat guides, welfare schemes, government offices, announcements, and FAQs with categorized badges and empty state.
3. **Continue Where You Left Off** (`ContinueWhereLeftOffCard`) — Personalized shortcut resuming the citizen's last activity, draft, recent guide, or document checklist.
4. **Frequently Used Government Services** — 6 core guides linked directly into the Panchayat Knowledge Database and tracked in Recent Guides.
5. **Ask Gramvia AI** — Quick shortcut to the honest offline FAQ Assistant.
6. **Document Readiness Shortcut** — Quick shortcut to document checklists and office requirements.
7. **Government Scheme Discovery** — Source-referenced official Tamil Nadu & central portals (`nrega.nic.in`, `tn.gov.in`, `tnesevai.tn.gov.in`, `tnrd.tn.gov.in`) with zero fabricated amounts/deadlines.
8. **Report Village Issue** — Shortcut showing live on-device draft count.
9. **Nearby Government Offices** — 5 key Tamil Nadu office categories with roles, working-hour guidance, and official portals (explicitly notes live GPS map arrives later).
10. **Recent Guides** — Persisted history (max 5) of opened Panchayat guides.
11. **Saved Checklist** (`ChecklistShortcutCard`) — Interactive on-device document readiness tracker persisted in `AsyncStorage` (never stores Aadhaar, OTP, or banking details).
12. **Latest Verified Announcements** — Source-referenced notices with official vs. guidance badges and `lastVerifiedDate`.
13. **Village Development Highlights** — Transparent GPDP / eGramSwaraj / RD&PR public planning references without synthetic statistics.
14. **Citizen Awareness Tip** (`AwarenessTipCard`) — Interactive rotating civic awareness tips.

## State Extensions (`src/store/AppContext.tsx`)

Added persisted fields under `gramvia_app_state_v1`:
- `recentGuides` (`recordGuideVisit`)
- `checklistItems` (`toggleChecklistItem`, `resetChecklist`)
- `lastActivity` (`recordLastActivity`)
