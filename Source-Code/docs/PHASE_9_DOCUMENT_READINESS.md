# Gramvia — Phase 9 Smart Document Readiness Finder

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 9 — Smart Document Readiness Finder

## Overview

Interactive wizard (`src/components/DocumentReadinessWizard.tsx`, route `/readiness`) that helps citizens prepare documents before visiting a Panchayat Office, Taluk Office, or TN e-Sevai centre.

## Supported Services (`src/data/documentReadiness.ts`)

1. Property Tax Name Transfer (House Ownership)
2. Community Certificate (TN e-Sevai)
3. Income Certificate (TN e-Sevai)
4. Household Drinking Water Connection
5. MGNREGA Job Card & Work Demand

## Dynamic Wizard Outputs (`src/utils/documentReadiness.ts`)

- **Preparation Score (`Readiness X%`)** with accessible progress bar and status badge (`Checklist Complete`, `In Progress`, `Needs Preparation`).
- **Required & Missing Documents** dynamically updated from simple service-based questions (e.g., Sale Deed vs. Inheritance adds Death & Legal Heir certificates; salaried Income Certificate adds salary slip).
- **Additional Prerequisites** tailored to user answers.
- **Responsible Office & Official Link** with `https://` official portal link and `lastVerifiedDate`.
- **Application Preparation Steps** in plain order.
- **Important Warnings & Reminders** (including privacy note: never enter Aadhaar, OTP, or bank credentials in Gramvia).

## Honesty Disclaimer

Every view clearly states:
> *"This readiness score measures your document preparation only — it does NOT guarantee government eligibility, verification, or approval."*
