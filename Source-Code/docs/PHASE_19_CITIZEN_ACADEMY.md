# Gramvia — Phase 19 Citizen Learning Academy

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 19 — Citizen Learning Academy

## Capabilities (`src/components/LearningAcademyTool.tsx`, route `/academy`)

### 1. Learning Modules (`src/data/academy.ts`)
9 offline civic lessons across 3 tracks with persisted completion tracking (`AsyncStorage` key `gramvia_academy_progress_v1`):
- **Citizen Rights Guides (3):** Gram Sabha Participation, Official Receipts & Acknowledgments, Public Information Awareness.
- **Panchayat Learning Modules (3):** 3 Tiers of Rural Governance, VAO vs. Panchayat Secretary vs. BDO, Annual Village Planning (GPDP).
- **Digital Safety Lessons (3):** Protecting OTP/PIN/Bank Details, Spotting Official Government URLs, Avoiding Unverified Middlemen.

### 2. Official Government Portal Tutorials (5)
Step-by-step safe-usage tutorials with verified HTTPS links:
1. **UMANG** (`web.umang.gov.in`)
2. **TN e-Sevai** (`tnesevai.tn.gov.in`)
3. **DigiLocker** (`digilocker.gov.in`)
4. **MyGov** (`mygov.in`)
5. **CPGRAMS** (`pgportal.gov.in`)

### 3. Interactive Civic Awareness Quiz
5 practical multiple-choice questions covering Gram Sabha rights, Patta vs. Property Tax, OTP safety, TN e-Sevai, and DigiLocker with instant scoring, explanations, and saved best score (`src/utils/academy.ts`).
