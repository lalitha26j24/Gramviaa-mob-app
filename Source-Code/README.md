# Gramvia

> **Your Village. Your Rights. Your Digital Guide.**
>
> *Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.*

---

## 1. Application Name

**Gramvia**
- **Tagline:** Your Village. Your Rights. Your Digital Guide.
- **Category:** Government Services / Civic Technology / Digital Governance
- **Platform:** Android Mobile Application (React Native + Expo SDK 58 + TypeScript strict mode)
- **Version:** `1.0.0` (Android `versionCode: 1`)
- **Initial Geographic Focus:** Tamil Nadu, India (architected for expansion across all Indian states and Union Territories)

---

## 2. Application ID

`com.gramvia.app`

Configured in both [app.json](app.json) (`expo.android.package` and `expo.ios.bundleIdentifier`) and [src/constants/appConfig.ts](src/constants/appConfig.ts).

---

## 3. Application Features

Gramvia provides 25 phases of integrated, offline-capable, privacy-first citizen guidance features:

1. **Design System, Accessibility & Performance (`/accessibility`)**
   - Light, Dark, and High Contrast themes (all verified to meet WCAG 2.1 AA contrast ratios), adjustable text scaling (`90%`–`130%`), TalkBack/VoiceOver accessibility labels (`44dp`/`48dp` touch targets), Low-End Android performance mode, Low-Internet Data Saver policy, and responsive layouts (`compact`, `phone`, `phablet`, `tablet`, `wide`).
2. **Navigation, Onboarding & Profiles**
   - Six main tabs: **Home**, **Services**, **AI Help**, **Report**, **Activity**, and **Profile**.
   - Three-screen onboarding, Guest Access (essential guides require no registration), Tamil Nadu location selector (state, district, local body), optional local profile, and Family Assistance Mode.
3. **Intelligent Home Dashboard (`/`)**
   - Welcome header, universal search, *Continue Where You Left Off*, **Smart Recommendations** (privacy-first on-device), frequently used services, quick action cards, interactive document checklist, scheme previews, nearby offices, latest verified notices, village development highlights, and citizen awareness tips.
4. **Panchayat Knowledge Database & Information Freshness**
   - 15 validated Panchayat topics (Gram Sabha, Birth & Death Registration, Property Tax, Drinking Water, Sanitation & Drainage, Building Permission, MGNREGA, Welfare Schemes, Panchayat Complaints, Village Development, Local Government Responsibilities, Citizen Rights, Certificates & Permissions, Public Infrastructure, and Panchayat Development Plans).
   - Every entry includes simple explanations, eligibility notes, required documents, procedures, responsible offices, common mistakes, official HTTPS references, `lastVerifiedDate`, and automatic **90-day freshness/expiry warnings**.
5. **Government Services Explorer & Interactive Guides (`/services`, `/guides/[id]`)**
   - 10 service categories with 16 services, a problem-first **Smart Service Journey** wizard, and detailed interactive guides with real-world scenarios, watermarked sample applications, common rejection reasons, walkthroughs, and read-aloud controls.
6. **Smart Search & Multilingual Voice Assistance (`/voice-assist`)**
   - Search across services, schemes, documents, offices, guides, and FAQs with typo tolerance, synonym clusters, filters, **English**, **Tamil (`தமிழ்`)**, and **Hindi (`हिन्दी`)** support, Speech-to-Text, and Text-to-Speech (`expo-speech`) with adjustable speed.
7. **Document Readiness & Application Preparation (`/readiness`, `/prepare`)**
   - Interactive **Document Readiness Finder** displaying a preparation-only score (e.g., `Readiness 75%`), missing documents, prerequisites, and warnings.
   - Editable **Application & Complaint Letter Generator** with personal notes, printable summaries, HTML-escaped PDF export (`expo-print` + `expo-sharing`), and saved local drafts.
8. **Government Scheme Finder (`/schemes`)**
   - Central and Tamil Nadu welfare schemes with tag-based eligibility guidance, benefits, required documents, and verified official HTTPS links.
9. **Gramvia AI Assistant (`/assistant`)**
   - Grounded citizen Q&A explaining government procedures, recommending schemes, generating checklists, flagging privacy/OTP risks, citing verified HTTPS references, and providing honest fallbacks when no verified match exists.
10. **Smart Document Scanner (`/scanner`)**
    - Runtime permission-gated camera/gallery import (`expo-image-picker`), document classification with manual override, real-time Aadhaar/OTP/bank warning, secure key marker (`expo-secure-store`), preview, search, filter, and organization.
11. **Village Issue Reporting & Duplicate Detection (`/report`)**
    - Draft local reports for Roads, Drinking Water, Drainage, Streetlights, Garbage, Infrastructure, and Other with up to 3 photos, optional GPS coordinates (`expo-location`), unmistakable local reference IDs (`GV-DRF-<CODE>-YYYYMMDD-XXXX`), and **private on-device duplicate complaint detection**.
12. **Application Tracking & Reminders (`/activity`)**
    - Personal activity history, draft/application status timelines, follow-up reminders (`expo-notifications`), and explicit `Local Record — Not Official Sync` origin labels.
13. **Government Office Finder (`/offices`)**
    - Directory of Village Panchayat, BDO, District Collectorate, and e-Sevai centres across Tamil Nadu with Google Maps search/directions links and official helpline dialing.
14. **Village Development Explorer & Gram Sabha Companion (`/development`)**
    - Links to 7 public transparency portals (GPDP, eGramSwaraj, TN RD&PR, MGNREGA, Jal Jeevan Mission, SBM-Gramin, PMAY-G) plus a local Gram Sabha question/suggestion notebook.
15. **Citizen Learning Academy (`/academy`)**
    - 9 offline modules (Citizen Rights, Panchayat Governance, Digital Safety), 5 step-by-step official portal tutorials (**UMANG**, **TN e-Sevai**, **DigiLocker**, **MyGov**, **CPGRAMS**), and an interactive 5-question quiz with saved progress.
16. **Offline Vault & Separate Family Profiles (`/offline-family`)**
    - Separate profiles per family member (independent language, text scale, offline guides, and saved schemes), offline checklist/drafts vault, and an honest local-first sync queue that marks items synced only on a real HTTP 2xx backend response.
17. **Citizen Feedback & Secure Admin Dashboard (`/admin`)**
    - Citizen-facing feedback card in Profile (blocking Aadhaar/OTP/banking inputs) feeding a role-based Admin Dashboard (`editor`, `verifier`, `admin`) covering Analytics, Guides, Schemes, Notices, Complaints Triage, Translations (EN/TA/HI), Content Verification, and User Feedback.
18. **Backend & Authorized Integrations (`/integrations`, `server/`)**
    - Standalone Node.js + Express + MongoDB backend (`server/index.mjs`) with Helmet, CORS allowlist, JWT Bearer RBAC guards, declarative schemas excluding Aadhaar/OTP/banking data, `expo-secure-store` token wrapper, and honest `not_configured` fallback adapters for **AI**, **Maps**, **DigiLocker OAuth2**, and **BHASHINI**.

---

## 4. End Users

- **Rural & Semi-Urban Citizens (Tamil Nadu, India):** Residents seeking clear, jargon-free steps, document checklists, scheme discovery, and local office locations — including users with limited digital literacy or intermittent internet.
- **Family Helpers & Caregivers:** Relatives or neighbors using **Family Assistance Mode** and separate family profiles to help elders, parents, or others prepare applications and read guides aloud in English, Tamil, or Hindi.
- **Gram Sabha Participants & Community Members:** Voters preparing questions, suggestions, and civic issue drafts to participate constructively in local village development.
- **Authorized Content Editors, Verifiers & Administrators:** Staff using the role-based Admin Dashboard (`/admin`) backed by JWT authentication to stage guides/schemes, verify content freshness, manage translations, triage feedback, and review non-PII analytics.

---

## 5. Technical Flow

### Architecture Overview

```mermaid
flowchart TD
    A["Citizen / Family Helper (Android App)"] --> B["Expo Router Navigation (6 Tabs + Feature Stack)"]
    B --> C["UI Layer (ThemeProvider: Light / Dark / High Contrast + Large Text)"]
    C --> D["State & Offline Layer (AppContext + AsyncStorage + Expo SecureStore)"]
    D --> E["Local Intelligence & Data Modules"]
    E --> E1["15-Topic Knowledge DB & 90-Day Freshness"]
    E --> E2["Smart Search, Recommendations & Duplicate Detector"]
    E --> E3["Document Readiness, Letter/PDF Export & AI Responder"]
    C --> F["Device APIs (Permission-Gated)"]
    F --> F1["Camera/Gallery, GPS, Speech TTS, Notifications"]
    D --> G["Optional HTTPS REST Client (timeout + Data Saver)"]
    G --> H["Node.js + Express API Server (server/)"]
    H --> I["JWT Auth & RBAC Middleware"]
    I --> J["MongoDB Collections (No Aadhaar/OTP/Bank Fields)"]
    I --> K["Authorized Integration Adapters (AI, Maps, DigiLocker, BHASHINI)"]
```

### End-to-End Request & Citizen Flow

1. **Onboarding & Access:** First launch presents 3 concise onboarding steps (language, text size, state/district/local body). Citizens can immediately continue in **Guest Access** without creating an account.
2. **Discovery & Preparation:** From **Home** or **Services**, citizens search bilingually, browse verified guides/schemes, run the **Smart Service Journey** or **Document Readiness Wizard**, check freshness dates, and generate editable application/complaint letters exported as PDF.
3. **Issue Drafting & Tracking:** On **Report**, citizens select a category, describe the issue, optionally attach photos or GPS (with runtime permission), receive a private **on-device duplicate check**, and save a local draft (`GV-DRF-...`). Citizens track drafts and set local follow-up reminders in **My Activity**.
4. **Offline-First Storage & Privacy:** Guides, schemes, checklists, family profiles, drafts, and feedback persist locally via `AsyncStorage`; sensitive session tokens use `expo-secure-store` with strict validators rejecting Aadhaar numbers, OTPs, and banking credentials.
5. **Optional Backend Sync & Integrations:** When a live HTTPS backend (`server/`) is configured via `.env`, `backendApiClient.ts` performs timeout-aware requests with Bearer JWT auth. External integrations (**AI**, **Maps**, **DigiLocker**, **BHASHINI**) activate strictly when authorized credentials exist in server environment variables; otherwise Gramvia falls back honestly to offline guidance and official HTTPS portals.
6. **Administration & Verification:** Authorized staff authenticate into `/admin` where `rbacMiddleware.ts` enforces role permissions (`editor`, `verifier`, `admin`) across all 8 management modules.

---

## Development, Testing & Release Commands

Run commands inside `Source-Code/`:

```powershell
# Install dependencies (note peer-dep flag for React 19 compatibility)
npm install --legacy-peer-deps

# Start Expo dev server
npm start

# Mandatory verification checks
npx tsc --noEmit
npx eslint .
npx prettier --check "src/**/*.{ts,tsx}" "server/**/*.ts" "__tests__/**/*.{ts,tsx}"
npx jest --ci
$env:EXPO_NO_TELEMETRY="1"; npx expo config --type public
```

### Android APK / Production Build (`eas.json`)

```powershell
# Recommended cloud APK build (signed)
npx eas-cli login
npx eas-cli build -p android --profile preview

# Production Android App Bundle (AAB)
npx eas-cli build -p android --profile production
```

### Optional Backend Server (`server/`)

```powershell
cd server
npm install
# Copy ../.env.example to .env and fill real MongoDB/JWT/integration keys locally
npm start
```

> Never commit `.env`, API keys, keystores, or local `.log` files.
