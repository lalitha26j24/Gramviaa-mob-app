# Gramvia — Phase 15 Village Issue Reporting

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 15 — Village Issue Reporting

## Supported Categories (`src/data/services.ts`)

1. **Roads** (`roads`)
2. **Water** (`drinking_water`)
3. **Drainage** (`drainage`)
4. **Streetlights** (`streetlights`)
5. **Garbage** (`garbage`)
6. **Infrastructure** (`infrastructure`)
7. **Other** (`other`)

## Features (`src/screens/ReportIssuesScreen.tsx`, `src/screens/MyActivityScreen.tsx`)

- **Photographs (up to 3)** — attach via Camera or Photo Gallery (`expo-image-picker`), requesting runtime permission strictly on tap.
- **Location & GPS (`src/utils/issueReporting.ts`)** — pairs active local body context with optional foreground GPS coordinates via `expo-location` (explicit permission requested on tap, configured in `app.json`).
- **Reference IDs** — generates unmistakable local draft reference IDs (`GV-DRF-<CODE>-YYYYMMDD-XXXX`) displayed on confirmation and inside **My Activity**.
- **Official Channels** — links directly to printable complaint letter / PDF export (`/prepare?type=complaint`), `TN CM Helpline Portal` (`cmhelpline.tnega.org`), and `TN RD&PR Portal` (`tnrd.tn.gov.in`).

## Honesty Rule

Local draft reference IDs (`GV-DRF-...`) are strictly on-device identifiers — Gramvia never claims an official government complaint was submitted or shows simulated tracking statuses.
