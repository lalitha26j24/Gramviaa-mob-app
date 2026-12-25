# Gramvia — Phase 20 Offline & Family Mode

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 20 — Offline and Family Mode

## Features (`src/components/OfflineFamilyTool.tsx`, route `/offline-family`)

### 1. Separate Family Profiles
- Create, switch, and remove separate profiles for family members (`Self`, `Mother`, `Father`, `Spouse`, `Elder / Grandparent`, `Student / Child`, `Neighbor`).
- Each member maintains independent preferred language, text size, saved offline guides, and saved schemes.
- Switching to a non-self profile automatically enables the **Family Assistance Mode** banner.

### 2. Offline Vault
- **Offline Guides** — save or remove interactive Panchayat & citizen guides per profile.
- **Saved Schemes** — bookmark Central & Tamil Nadu welfare schemes locally per profile.
- **Document Checklist** — synced directly with the interactive on-device checklist in `AppContext`.
- **Draft Complaints** — displays offline complaint drafts saved from Report Issues (`GV-DRF-...`).

### 3. Honest Synchronization (`src/services/offlineSyncService.ts`)
- Local queue tracks offline changes (`pending_local`, `failed_offline`, `synced`) persisted in `AsyncStorage` (`gramvia_offline_family_v1`).
- Never fakes cloud sync: items are only marked `synced` when a real configured backend server responds with HTTP 2xx. Otherwise items stay queued locally with clear offline status messages.
