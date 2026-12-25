# Gramvia — Phase 8 Smart Search

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 8 — Smart Search

## Capabilities (`src/utils/smartSearchEngine.ts`, `src/data/searchSynonyms.ts`)

- **Bilingual Search (English & தமிழ் + Tanglish)** across all **6 entity types**:
  1. Services (`GOVERNMENT_SERVICES_CATALOG`)
  2. Schemes (`WELFARE_SCHEME_PREVIEWS`)
  3. Documents (extracted from official service checklists)
  4. Offices (`NEARBY_OFFICE_TYPES`)
  5. Guides (`PANCHAYAT_KNOWLEDGE_BASE` + `INTERACTIVE_GUIDES`)
  6. FAQs (`OFFLINE_FAQ_PROMPTS` + service FAQs)
- **Typo Tolerance:** Bounded Levenshtein edit distance (≤1 for 4–5 char tokens, ≤2 for ≥6 char tokens).
- **Synonyms:** Bilingual synonym clusters mapping phrases like `house tax` / `veetu vari` / `வீட்டு வரி`, `100 days` / `100 நாள் வேலை`, `kudineer` / `குடிநீர்`, `patta` / `பட்டா`, and `gram sabha` / `கிராம சபை`.
- **Suggestions:** Popular English/Tamil quick chips and live autocomplete suggestions.
- **Filters:** Instant category filter pills (`All`, `Services`, `Schemes`, `Documents`, `Offices`, `Guides`, `FAQs`).
- **Voice Search (`src/utils/voiceSearch.ts`):** Uses the browser Web Speech API (`en-IN` / `ta-IN`) when available on web with permission error handling; on devices without native speech-recognition binaries, honestly prompts citizens to use their keyboard mic or tap realistic Tamil/English spoken-phrase chips.
