# Phase 22 — Admin Dashboard

## Goal
Provide secure, role-based administration for managing Gramvia guides, schemes, announcements, complaints triage, translations, content verification, user feedback, and non-PII analytics.

## Backend RBAC Foundation (`server/`)
- `server/config/adminRoles.ts`: Role matrix for `citizen`, `editor`, `verifier`, and `admin` across 10 granular permissions.
- `server/middleware/rbacMiddleware.ts`: Framework-agnostic `evaluateAdminAccess()` returning HTTP `401` / `403` / `200` decisions for JWT-authenticated routes.
- `server/controllers/adminController.ts`: `authorizeControllerAction()` guard for Express controllers.
- `server/validators/adminValidators.ts`: HTTPS URL validation and Aadhaar/OTP/banking sensitive data rejection.
- `server/routes/adminRoutes.ts`: Declarative REST contract (`ADMIN_ROUTE_SPECS`) covering all 8 admin modules under `/api/v1/admin/*`.

## Mobile Admin Workspace (`/admin`)
- `src/types/admin.ts`: Strict TypeScript interfaces for sessions, drafts, announcements, complaint triage, translations, verification records, feedback, and analytics.
- `src/services/adminService.ts`:
  - `loginToAdminBackend()` authenticates strictly over HTTPS without storing passwords or faking success.
  - `createLocalPreviewSession()` enables an explicitly labeled offline sandbox (`Local Review — Not Synced`).
  - `computeAdminAnalytics()` computes live non-PII metrics from local guides, schemes, notices, issue drafts, translations, and feedback.
  - AsyncStorage persistence under `gramvia_admin_workspace_v1`.
- `src/components/AdminDashboardTool.tsx`, `src/screens/AdminDashboardScreen.tsx`, `src/app/admin.tsx`:
  1. **Analytics**: Guide freshness, scheme counts, published notices, triaged issues, translation completeness %, and open feedback.
  2. **Guides**: Stage new guide drafts requiring HTTPS official source URLs.
  3. **Schemes**: Stage Central and Tamil Nadu scheme drafts requiring HTTPS portal links.
  4. **Announcements**: Create drafts and toggle local publish state with source verification dates.
  5. **Complaints**: Triage local issue drafts (`Needs Info` / `Refer to Portal`) without claiming official government submission.
  6. **Translations**: Manage English, Tamil (`தமிழ்`), and Hindi (`हिन्दी`) key overrides.
  7. **Content Verification**: Inspect 90-day freshness status and record local verifier sign-offs.
  8. **User Feedback**: Log and resolve non-PII accuracy, translation, usability, and feature feedback.

## Verification
- Automated tests in `__tests__/phase22AdminDashboard.test.tsx` verify server RBAC guards, validators, honest HTTPS login, non-PII analytics, all 8 interactive modules, and read-only role restrictions.
