# Gramvia

**Your Village. Your Rights. Your Digital Guide.**

> **Important Positioning:** Gramvia is a citizen guidance and assistance platform, **not** a replacement for official government portals. All official submissions, payments, and legal approvals happen strictly on authorized government portals or offices.

---

## 1. Application Name & Tagline

- **Application Name:** **Gramvia**
- **Tagline:** *Your Village. Your Rights. Your Digital Guide.*
- **Tech Stack:**
  - **Mobile Frontend:** **React Native** (`0.89.1`), **Expo** (`~58.1.5`), **Expo Router** (`~58.1.2`), **TypeScript** (`~5.8.3`, strict mode), **React** (`19.3.0`), `@expo/vector-icons`
  - **Local Persistence & Security:** **AsyncStorage** (`@react-native-async-storage/async-storage`), **Expo SecureStore** (`expo-secure-store`)
  - **Device Capabilities:** `expo-speech` (TTS), `expo-print` & `expo-sharing` (PDF export), `expo-image-picker` (camera/gallery), `expo-location` (GPS), `expo-notifications` (reminders), `expo-splash-screen`
  - **Backend API (`Source-Code/server/`):** **Node.js** (ES modules), **Express** (`^4.21.2`), **MongoDB / Mongoose** (`^8.9.5`), **JWT** (`jsonwebtoken`), **Helmet**, **CORS**, **bcryptjs**
  - **Authorized Integration Adapters:** **AI**, **Maps**, **DigiLocker (OAuth2)**, and **BHASHINI** (EN / தமிழ் / हिन्दी) — activated strictly when authorized keys are provided in server `.env`
  - **Testing & Tooling:** **Jest** (`jest-expo`), **React Native Testing Library** (`^14.1.1`), **ESLint** (flat config), **Prettier**, **EAS Build** (`Source-Code/eas.json`)

---

## 2. App Details & Application ID

- **Application ID / Package Name:** **`com.gramvia.app`**
  - Android Package (`Source-Code/app.json` → `expo.android.package`): `com.gramvia.app`
  - iOS Bundle Identifier (`Source-Code/app.json` → `expo.ios.bundleIdentifier`): `com.gramvia.app`
  - App Config Constant (`Source-Code/src/constants/appConfig.ts` → `APP_CONFIG.packageId`): `com.gramvia.app`
- **Version:** `1.0.0` (Android `versionCode: 1`)
- **Category:** Government Services / Civic Technology / Digital Governance
- **Primary Platform:** Android Mobile Application (iOS & Web compatible via Expo)
- **Initial Geographic Focus:** **Tamil Nadu, India** (structured for expansion to all Indian states and Union Territories)
- **App Overview:** Gramvia connects citizens with local Panchayat knowledge, welfare schemes, document readiness tools, office directories, letter/PDF preparation, village issue drafting, citizen learning modules, and multilingual voice assistance — usable offline and without mandatory registration.
- **UI & Theme System:**
  - **Light Theme:** Deep Green primary (`#14532D`), Navy Blue secondary (`#1E3A5F`), Warm White background (`#FAF8F3`), Light Neutral surface (`#F2EFE8`).
  - **Dark Theme:** Mint primary (`#34D399`), Blue secondary (`#60A5FA`), dark slate background (`#0F1419`) and elevated surfaces (`#171F27`).
  - **High Contrast Theme:** Pure white background (`#FFFFFF`), high-contrast deep green (`#0A3D1F`), and pure black text/borders (`#000000`) for maximum readability.
  - **Accessibility & Responsiveness:** All three palettes are verified for **WCAG 2.1 AA** contrast ratios, paired with adjustable text scaling (**90%–130%**), `44dp`/`48dp` touch targets, TalkBack/VoiceOver roles, and responsive breakpoints (`compact`, `phone`, `phablet`, `tablet`, `wide`).

---

## 3. Application Features

- **Six-Tab Navigation & Onboarding:** Smooth navigation across **Home**, **Services**, **AI Help**, **Report**, **Activity**, and **Profile** with a 3-step onboarding flow (language, text size, state/district/local body) and instant **Guest Access**.
- **Intelligent Home Dashboard (`/`):** Personalized welcome card, universal search, *Continue Where You Left Off*, on-device **Smart Recommendations**, frequently used services, quick action cards, interactive document checklist, scheme previews, nearby offices, latest verified notices, village development highlights, and citizen awareness tips.
- **Panchayat Knowledge Database & Information Freshness:** 15 validated Panchayat topics with simple explanations, eligibility notes, required documents, procedures, responsible offices, common mistakes, official HTTPS links, `lastVerifiedDate`, and automatic **90-day expiry warnings**.
- **Government Services Explorer & Smart Service Journeys (`/services`):** 10 categories covering 16 services plus a problem-first wizard that maps everyday citizen needs (e.g., changing house ownership details) to likely services and document checklists.
- **Interactive Guides & Read-Aloud (`/guides/[id]`):** Step-by-step guides featuring *In Simple Words*, eligibility, timelines/fees caveats, real-life scenarios, watermarked sample applications, common rejection reasons, interactive walkthroughs, and `expo-speech` read-aloud controls.
- **Multilingual Smart Search & Voice Hub (`/voice-assist`):** Search across services, schemes, documents, offices, guides, and FAQs with typo tolerance, synonyms, entity filters, Speech-to-Text, and Text-to-Speech supporting **English**, **Tamil (`தமிழ்`)**, and **Hindi (`हिन्दी`)**.
- **Smart Document Readiness Finder (`/readiness`):** Interactive question-based wizard computing a **preparation-only readiness score** (e.g., `Readiness 75%`), missing documents, prerequisites, warnings, and official links.
- **Application & Complaint Letter Preparation (`/prepare`):** Editable templates for applications and complaints, personal notes, printable summaries, HTML-escaped **PDF export** (`expo-print` + `expo-sharing`), and saved local drafts.
- **Government Scheme Finder (`/schemes`):** Central and Tamil Nadu welfare schemes with tag-based eligibility guidance, benefits, required documents, and verified official HTTPS application links.
- **Gramvia AI Assistant (`/assistant`):** Grounded offline-capable Q&A explaining procedures, recommending schemes, generating checklists, flagging OTP/Aadhaar safety risks, citing HTTPS official portals, and responding honestly when no verified match exists.
- **Smart Document Scanner (`/scanner`):** Permission-gated camera/gallery import, keyword-based document classification with manual override, real-time Aadhaar/OTP/bank warning, secure vault key marker (`expo-secure-store`), image preview, and organizer.
- **Village Issue Reporting & Private Duplicate Detection (`/report`):** Create drafts for Roads, Drinking Water, Drainage, Streetlights, Garbage, Infrastructure, and Other with up to 3 photos, optional GPS coordinates, unmistakable local reference IDs (`GV-DRF-<CODE>-YYYYMMDD-XXXX`), and **on-device duplicate complaint detection**.
- **Application Tracking & Follow-Up Reminders (`/activity`):** Personal activity history, status timelines, local follow-up notifications (`expo-notifications`), and explicit `Local Record — Not Official Sync` badges distinguishing local records from official portals.
- **Government Office Finder (`/offices`):** Directory of Village Panchayat, BDO, District Collectorate, and e-Sevai centres across Tamil Nadu with Google Maps search/directions links and helpline dialing.
- **Village Development Explorer & Gram Sabha Companion (`/development`):** 7 official public transparency portal links (GPDP, eGramSwaraj, TN RD&PR, MGNREGA, Jal Jeevan Mission, SBM-Gramin, PMAY-G) paired with a local Gram Sabha question and suggestion notebook.
- **Citizen Learning Academy (`/academy`):** 9 offline learning modules (Citizen Rights, Panchayat Governance, Digital Safety), 5 official portal tutorials (**UMANG**, **TN e-Sevai**, **DigiLocker**, **MyGov**, **CPGRAMS**), and an interactive 5-question quiz with saved progress.
- **Offline Vault & Family Assistance Mode (`/offline-family`):** Separate family member profiles (independent language, text scale, saved guides, and saved schemes), offline vault for guides/schemes/checklists/drafts, and an honest local-first sync queue.
- **Accessibility & Performance Center (`/accessibility`):** Live WCAG 2.1 contrast badges, High Contrast toggle, Large Text preview, TalkBack touch target toggle (`44dp`/`48dp`), Low-End Android rendering profile, Low-Internet Data Saver mode, and responsive viewport metrics.
- **Citizen Feedback & Role-Based Admin Dashboard (`/admin`):** Privacy-first feedback card inside **Profile** feeding an RBAC-protected Admin Dashboard (`editor`, `verifier`, `admin`) covering Analytics, Guides, Schemes, Notices, Complaints Triage, Translations (EN/TA/HI), Content Verification, and User Feedback.
- **Backend & Authorized Integrations Hub (`/integrations`):** Live server health check, `expo-secure-store` token status and clear action, and honest `Configured` vs `Requires Authorization` cards for **AI**, **Maps**, **DigiLocker**, and **BHASHINI**.

---

## 4. End Users

- **Rural & Semi-Urban Citizens (Tamil Nadu & India):** Everyday users who need plain-language steps, document checklists, welfare scheme discovery, and local office directions — including citizens with limited digital literacy or slow mobile internet.
- **Family Helpers & Caregivers:** Relatives, neighbors, or youth assisting elders and parents using **Family Assistance Mode**, separate family profiles, large text, and multilingual read-aloud guidance.
- **Gram Sabha Participants & Local Residents:** Citizens preparing civic issue drafts, reviewing public transparency portals, and organizing written questions or suggestions for Gram Sabha meetings.
- **Authorized Editors, Verifiers & Administrators:** Staff using the JWT/RBAC-guarded Admin Dashboard (`/admin`) to stage guides and schemes, verify 90-day content freshness, manage EN/TA/HI translations, triage feedback, and review non-PII analytics.

---

## 5. Technical Flow

```mermaid
flowchart TD
    A["User Launches Gramvia (com.gramvia.app)"] --> B["Onboarding / Guest Access & Preferences"]
    B --> C["6-Tab Expo Router Shell (Home, Services, AI Help, Report, Activity, Profile)"]
    C --> D["Theme & Responsive Layer (Light / Dark / High Contrast + Large Text + Low-End Mode)"]
    C --> E["Local State & Storage (AppContext + AsyncStorage + Expo SecureStore)"]
    E --> F["Offline Knowledge, Search, Recommendations, Readiness, PDF & Duplicate Detection"]
    C --> G["Permission-Gated Device APIs (Camera, Gallery, GPS, Speech, Notifications)"]
    E --> H["Optional HTTPS REST Client (backendApiClient.ts + Data Saver Timeouts)"]
    H --> I["Node.js + Express API Server (Source-Code/server/index.mjs)"]
    I --> J["JWT Auth & RBAC Middleware (citizen / editor / verifier / admin)"]
    J --> K["MongoDB Schemas (Excludes Aadhaar, OTP & Banking Fields)"]
    J --> L["Authorized Integration Adapters (AI, Maps, DigiLocker, BHASHINI)"]
```

1. **Launch & Privacy-First Access:** On startup, `ThemeProvider` and `AppProvider` hydrate saved preferences (theme, text scale, language, district/local body, checklists, drafts, and family profiles) from `AsyncStorage`. First-time users complete a 3-screen onboarding flow and may continue immediately in **Guest Access** without creating an account.
2. **Citizen Discovery & Preparation:** From **Home** or **Services**, user actions trigger local lookups against validated TypeScript data modules (`PANCHAYAT_KNOWLEDGE_BASE`, `GOVERNMENT_SERVICES_CATALOG`, `GOVERNMENT_SCHEMES`). Users run **Smart Search**, **Smart Service Journeys**, **Document Readiness** scoring, or **Letter/PDF Generation** completely offline.
3. **Device Permissions & Issue Drafting:** Camera, gallery, GPS, and notification permissions are requested **only** when the user explicitly taps the corresponding action. On **Report**, drafts pass through on-device duplicate detection (`duplicateComplaintDetector.ts`), receive a local reference ID (`GV-DRF-...`), and persist in `AsyncStorage` for follow-up in **My Activity**.
4. **Authentication & Secure Storage:** Optional backend/admin login posts credentials strictly over HTTPS (or `localhost` dev) via `backendApiClient.ts`. Passwords are never saved locally. Signed JWT bearer tokens are kept in `expo-secure-store` via `secureStorageService.ts`, which rejects sensitive strings such as Aadhaar numbers, OTPs, and banking credentials.
5. **Role-Based Backend & External Integrations:** On the optional Node.js/Express server (`Source-Code/server/index.mjs`), `rbacMiddleware.ts` and `requirePermission()` enforce `401`/`403`/`200` access decisions across `editor`, `verifier`, and `admin` roles before serving protected routes or writing to MongoDB. External adapters (**AI**, **Maps**, **DigiLocker OAuth2**, **BHASHINI**) verify server environment variables first and return honest `not_configured` fallbacks when keys are absent — never fabricating live data or cloud sync.
6. **Quality Gates & Release Pipeline:** Code inside `Source-Code/` is verified with strict TypeScript (`tsc --noEmit`), ESLint, Prettier, Expo config validation, and **29 Jest test suites (107 passing tests)**. Android APK (`preview`) and App Bundle (`production`) builds are configured in `Source-Code/eas.json`.

---

## Quick Start (Inside `Source-Code/`)

```powershell
cd Source-Code
npm install --legacy-peer-deps
npm start

# Verification checks
npx tsc --noEmit
npx eslint .
npx prettier --check "src/**/*.{ts,tsx}" "server/**/*.ts" "__tests__/**/*.{ts,tsx}"
npx jest --ci

# Android APK build (EAS Cloud)
npx eas-cli login
npx eas-cli build -p android --profile preview
```

For detailed module documentation, see [`Source-Code/README.md`](Source-Code/README.md) and [`Source-Code/docs/`](Source-Code/docs/).
