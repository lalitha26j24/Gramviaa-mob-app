# Gramvia — Phase 3 Navigation, User Profiles & Onboarding

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 3 — Navigation, User Profiles, and Onboarding

## Six Main Navigation Sections (`src/app/(tabs)/`)

1. **Home** (`/`) — Branded overview, active location card, guest/profile badge, Family Assistance banner, quick actions.
2. **Services** (`/services`) — Searchable, category-filtered Tamil Nadu civic service guidance with official portal pointers (`tnesevai.tn.gov.in`, `tnrd.tn.gov.in`, `crstn.org`). Works without registration.
3. **AI Assistant** (`/assistant`) — Honest offline FAQ guidance screen (explicitly states live AI API connects in a later backend phase).
4. **Report Issues** (`/report`) — Local grievance draft preparation with category selection; clearly states drafts are NOT officially submitted.
5. **My Activity** (`/activity`) — On-device draft viewer & deletion, access mode summary, zero fake tracking statuses.
6. **Profile** (`/profile`) — Guest/registered local profile toggle, Family Assistance Mode, English/Tamil language switch, text size, theme & contrast, location selector, replay onboarding.

## Three-Screen Onboarding (`src/app/onboarding.tsx`)

1. **Welcome & Citizen Positioning** — Logo, rights summary, no-registration guarantee.
2. **Language, Text Size & Theme** — English / Tamil, 4 text scales (90%–130%), Light / Dark / High-Contrast.
3. **Location & Access Mode** — State → District → Local Body selector (Tamil Nadu active; other states clearly marked planned), plus **Continue as Guest** or optional local profile registration.

## Privacy & Persistence

- Preferences and local drafts persist via `@react-native-async-storage/async-storage` (`gramvia_app_state_v1`).
- Never asks for or stores Aadhaar numbers, OTPs, or banking details.
- Essential guides are accessible immediately in **Guest Access**.
