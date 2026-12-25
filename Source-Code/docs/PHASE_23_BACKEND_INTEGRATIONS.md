# Phase 23 — Backend and Integrations

## Goal
Implement the Node.js, Express, MongoDB, REST API, authentication, role-based access control, Expo SecureStore layer, and authorized integration adapters for AI, Maps, DigiLocker, and BHASHINI.

## Backend (`server/`)
- `server/package.json` & `server/index.mjs`: Standalone Node.js + Express + Mongoose server with Helmet, CORS allowlist, JWT bearer verification, RBAC permission guard, health endpoint (`/api/v1/health`), and non-secret integration flags (`/api/v1/integrations/status`).
- `server/config/env.ts`: Typed environment loader (`loadServerConfig`) exposing boolean `*Configured` flags without ever leaking secret values.
- `server/config/database.ts`: MongoDB collection definitions, URI validation (`mongodb://` / `mongodb+srv://`), and production/dev pool options.
- `server/models/schemas.ts`: Declarative document schemas (`User`, `Guide`, `Scheme`, `Announcement`, `Feedback`, `AuditLog`) explicitly excluding Aadhaar/OTP/banking fields.
- `server/services/authService.ts`: Token claims creation and strict issuer/role/expiry verification.
- `server/services/integrationAdapters.ts`: Authorized HTTPS adapters with honest `not_configured` fallbacks for:
  - **AI Civic Assistant** (`AI_PROVIDER_URL`, `AI_API_KEY`)
  - **Maps & Directions** (`MAPS_API_KEY`, fallback to direct Google Maps HTTPS links)
  - **DigiLocker OAuth2** (`DIGILOCKER_CLIENT_ID`, HTTPS `DIGILOCKER_REDIRECT_URI`)
  - **BHASHINI** (`BHASHINI_USER_ID`, `BHASHINI_API_KEY` for EN / தமிழ் / हिन्दी)
- `server/routes/apiRoutes.ts`: Complete REST API contract combining public/user routes and `ADMIN_ROUTE_SPECS`.

## Mobile Secure Storage & Integrations Hub (`/integrations`)
- `src/services/secureStorageService.ts`: Allowlisted `expo-secure-store` wrapper with sensitive-data rejection and one-tap session clear.
- `src/services/backendApiClient.ts`: Timeout-aware REST client enforcing HTTPS (or `localhost` dev) and attaching stored Bearer tokens safely.
- `src/components/IntegrationsHubPanel.tsx`, `src/screens/IntegrationsHubScreen.tsx`, `src/app/integrations.tsx`: Live health checker, SecureStore status, and honest integration cards linked from `ProfileScreen`.
- `.env.example`: Documented blank env keys for optional Maps, DigiLocker, and BHASHINI authorization.

## Verification
- Automated tests in `__tests__/phase23BackendIntegrations.test.tsx` cover server config/DB validation, JWT claims checks, all 4 integration adapters (unconfigured + mocked configured), SecureStore guards, API client URL checks, and `IntegrationsHubScreen`.
