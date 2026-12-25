# Phase 24 — Testing and Quality Assurance

## Goal
Validate Gramvia across unit, integration, and UI tests covering navigation, APIs, offline mode, AI assistant grounding, security, runtime permissions, accessibility, and error handling.

## Added QA Suites
1. **`__tests__/phase24NavigationAndErrors.test.tsx`**
   - Verifies all 6 main navigation tabs (`home`, `services`, `assistant`, `report`, `activity`, `profile`) have unique routes and accessible labels.
   - Verifies all internal app routes are distinct and valid.
   - Tests `ErrorState` (`alert` role + retry action), `EmptyState` (`summary` role + action CTA), and `LoadingScreen` (`progressbar` role).
2. **`__tests__/phase24ApiOfflineAi.test.ts`**
   - Tests `apiRequest()` for non-HTTPS rejection, offline exceptions, HTTP 500 handling, and `SecureStore` Bearer header attachment.
   - Tests `attemptSyncWithBackend()` offline integrity (`pending_local`, `failed_offline`, `synced` strictly on HTTP 2xx).
   - Tests `generateAssistantReply()` for privacy/OTP safety guidance, HTTPS citations, and honest fallback on unmatched queries.
3. **`__tests__/phase24SecurityPermissionsA11y.test.tsx`**
   - Scans official URLs across Panchayat Knowledge, Government Services, Schemes, Development Sources, and Academy Portal Tutorials to confirm 100% HTTPS (`https://`).
   - Confirms zero Aadhaar-like 12-digit numbers exist in bundled learning modules and verifies `containsSensitiveCitizenData()` blocks Aadhaar, OTP, IFSC, and bank account keywords.
   - Verifies graceful denial handling for **camera**, **gallery**, **location**, and **notification** runtime permissions.
   - Verifies WCAG 2.1 AA contrast ratios (`>= 4.5:1`) across Light, Dark, and High Contrast palettes for primary text, secondary text, primary buttons, and secondary buttons, plus `TOUCH_TARGET_MIN >= 44`.

## Quality Gates
- `npx tsc --noEmit` (strict TypeScript, zero errors)
- `npx eslint .` (zero errors, zero warnings)
- `npx prettier --check` (all source, server, and test files formatted)
- `npx jest --ci --coverage` (all unit, integration, and UI suites green)
- `EXPO_NO_TELEMETRY=1 npx expo config --type public` (valid Expo manifest)
