# Gramvia — Phase 1 Architecture & Setup Notes

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Initial Focus:** Tamil Nadu, India  
**Phase:** 1 — Project Initialization and Development Environment  

## Folder Structure

```text
Source-Code/
├── src/
│   ├── app/          # Expo Router file-based routes (_layout.tsx, index.tsx)
│   ├── assets/       # Images, icons, fonts (standard spelling of assets/)
│   ├── components/   # Reusable UI components
│   ├── constants/    # App identity and static configuration
│   ├── data/         # Verified Panchayat & scheme datasets (upcoming phases)
│   ├── hooks/        # Shared React hooks (upcoming phases)
│   ├── i18n/         # Localization setup for English & Tamil (upcoming phases)
│   ├── navigation/   # Navigation helpers and typed route definitions
│   ├── screens/      # Modular screen implementations
│   ├── services/     # API, SQLite, SecureStore, and device services
│   ├── store/        # Application state management
│   ├── theme/        # Design system tokens (colors, spacing, radii, typography)
│   ├── types/        # Shared TypeScript interfaces and types
│   └── utils/        # Pure helper functions
├── server/
│   ├── config/       # Environment and database configuration
│   ├── controllers/  # Express request handlers
│   ├── middleware/   # Auth, RBAC, error handling, and security middleware
│   ├── models/       # MongoDB schemas and models
│   ├── routes/       # REST API route definitions
│   ├── services/     # Business logic and external integrations
│   └── validators/   # Request payload validation
├── __tests__/        # Jest & React Native Testing Library tests
└── docs/             # Architecture and phase documentation
```

## Tooling Configured

- **TypeScript (strict mode):** `tsconfig.json` with `@/*` path alias to `src/*`
- **ESLint:** `eslint.config.js` (flat config extending `eslint-config-expo/flat`)
- **Prettier:** `.prettierrc` & `.prettierignore`
- **Jest + RNTL:** `jest.config.js` (`jest-expo` preset) & `jest.setup.ts`
- **Expo Configuration:** `app.json` (Expo Router root set to `./src/app`, Android package `com.gramvia.app`)
- **Environment Variables:** `.env.example` (secrets excluded via `.gitignore`)

## Verification Commands

```powershell
cd Source-Code
npm run typecheck    # npx tsc --noEmit
npm run lint         # eslint .
npm run format:check # prettier check
npm test             # jest
```

## Positioning & Data Integrity

Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals. Official government procedures, fees, deadlines, and eligibility rules must always carry verified sources and last-verified dates before being presented as official.
