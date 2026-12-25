# Gramvia — Phase 17 Government Office Finder

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 17 — Government Office Finder

## Office Categories (`src/data/offices.ts`)

Covers all 4 required office types across Tamil Nadu districts (`Madurai`, `Chennai`, `Coimbatore`, `Tiruchirappalli`, `Salem`, `Thanjavur`, `Tirunelveli`, `Erode`) plus statewide e-Sevai locator:
1. **Panchayat Offices** (`panchayat`)
2. **Block Development Offices — BDO** (`bdo`)
3. **District Offices / Collectorates** (`district`)
4. **TN e-Sevai Centres** (`esevai`)

## Capabilities (`src/components/OfficeFinderTool.tsx`, route `/offices`)

- **Search & Filters** — search by name/address/service, filter by Office Type and District (defaults to user's selected district).
- **Maps & Directions (`src/utils/offices.ts`)** — opens verified HTTPS Google Maps search and turn-by-turn directions (`maps/dir`), optionally anchored from the citizen's live GPS origin via `expo-location` (permission requested only on tap).
- **Contacts & Official Portals** — displays the official Tamil Nadu CM Helpline (`1100`) where applicable with `tel:` dialer action, plus verified `*.nic.in` / `*.tn.gov.in` official district and department links.
- **Honesty & Source Verification** — displays `sourceLabel` and `lastVerifiedDate` on every card; street addresses/extensions that cannot be live-verified are explicitly marked **`Confirm Locally`** rather than fabricated.
