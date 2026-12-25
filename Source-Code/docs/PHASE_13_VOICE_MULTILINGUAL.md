# Gramvia — Phase 13 Voice & Multilingual Assistance

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 13 — Voice and Multilingual Assistance

## Languages Supported

| Language | Code | Speech Locale |
|---|---|---|
| English | `en` | `en-IN` |
| Tamil (தமிழ்) | `ta` | `ta-IN` |
| Hindi (हिन्दी) | `hi` | `hi-IN` |

## Capabilities

- **Multilingual UI (`src/i18n/translations.ts`)** — full English, Tamil, and Hindi navigation, onboarding, home, and profile translations with `getSpeechLocale()`.
- **Speech-to-Text & Voice Search (`src/utils/voiceSearch.ts`, `UniversalSearchBar.tsx`)** — uses Web Speech API (`en-IN` / `ta-IN` / `hi-IN`) when available on web, plus honest microphone guidance and spoken-phrase chips in all 3 languages on devices without native speech-recognition binaries.
- **Text-to-Speech (`src/utils/readAloud.ts`)** — powered by `expo-speech` with language locale matching and adjustable reading speed (**Slow 0.8x**, **Normal 0.95x**, **Fast 1.15x**).
- **Read-Aloud Guides (`InteractiveGuideView.tsx`)** — upgraded with user-language narration and speed selectors across all 5 interactive guides.
- **Dedicated Hub (`src/screens/VoiceAssistanceScreen.tsx`, `/voice-assist`)** — linked from `HomeScreen` and `ProfileScreen`.
- **Hindi Smart Search (`src/data/searchSynonyms.ts`, `src/utils/smartSearchEngine.ts`)** — Devanagari script synonyms (e.g., `पेयजल`, `ग्राम सभा`, `मनरेगा`, `शिकायत`, `मकान कर`) and prioritized suggestions.
