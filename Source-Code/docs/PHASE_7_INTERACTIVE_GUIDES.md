# Gramvia — Phase 7 Interactive Guides & Real-World Examples

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 7 — Interactive Guides and Real-World Examples

## 5 Detailed Interactive Guides (`src/data/interactiveGuides.ts`)

1. **Property Tax Name Transfer (House Ownership Change)** (`guide-house-ownership`)
2. **Community Certificate (TN e-Sevai)** (`guide-community-cert`)
3. **Household Drinking Water Connection** (`guide-drinking-water`)
4. **Attending & Petitioning in Gram Sabha** (`guide-gram-sabha`)
5. **MGNREGA Job Card & Work Demand** (`guide-mgnrega`)

## All 10 Required Sections per Guide

1. In Simple Words
2. Who Can Apply?
3. Required Documents
4. Step-by-Step Process
5. Where to Apply?
6. Expected Timeline *(verified or `"Confirm Locally"` — never fabricated)*
7. Official Fees *(verified or `"Confirm Locally"` — never fabricated)*
8. Common Mistakes
9. What Happens Next?
10. Related Service *(with verified HTTPS official portal link)*

## Interactive Features (`src/components/InteractiveGuideView.tsx`)

- **Real-Life Scenarios** — practical Tamil Nadu citizen situations and recommended actions.
- **Sample Application** — educational template clearly watermarked with bracketed placeholders (no fake Aadhaar/IDs).
- **Common Rejection Reasons** — warning callout highlighting frequent mistakes leading to rejection.
- **Interactive Walkthrough** — step-by-step Previous / Next / Restart wizard with tips.
- **Read-Aloud Controls** — Play / Stop narration powered by `expo-speech` (`src/utils/readAloud.ts`).
- **Related Guide Suggestions** — linked guide cards navigating cleanly via `/guides/[id]`.
