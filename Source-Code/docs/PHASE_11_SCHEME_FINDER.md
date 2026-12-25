# Gramvia — Phase 11 Government Scheme Finder

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 11 — Government Scheme Finder

## Scheme Catalog (`src/data/schemes.ts`)

11 validated welfare schemes covering both **Central Government (5)** and **Tamil Nadu State (6)**:

**Central Government:**
- MGNREGA Rural Employment Guarantee (`nrega.nic.in`)
- PM-KISAN (`pmkisan.gov.in`)
- National Scholarship Portal (NSP) (`scholarships.gov.in`)
- Pradhan Mantri Awaas Yojana — Gramin (PMAY-G) (`pmayg.nic.in`)
- Ayushman Bharat — PM-JAY (`pmjay.gov.in`)

**Tamil Nadu State:**
- Chief Minister’s Comprehensive Health Insurance — CMCHIS (`cmchistn.com`)
- Kalaignar Magalir Urimai Thittam (`tn.gov.in`)
- Pudhumai Penn Higher Education Assurance (`tn.gov.in/department/30`)
- TN Social Security Pensions (Old Age / Widow / Disability) (`tnesevai.tn.gov.in`)
- Tamil Nadu Agriculture & Uzhavan Services (`tnagrisnet.tn.gov.in`)
- Tamil Nadu Rural Housing & Sanitation Support (`tnrd.tn.gov.in`)

## Features (`src/components/SchemeFinderTool.tsx`, route `/schemes`)

- **Eligibility Suggestions** — select citizen tags (Rural Resident, Farmer, Student, Woman, Senior Citizen, Manual Worker, Household/Family, Differently Abled) for ranked suggestions with clear match reasons.
- **Level & Category Filters + Search** — switch between All, Tamil Nadu, and Central Govt., plus 7 categories.
- **Expandable Scheme Details** — benefits (honest descriptions without fabricated rupee amounts or deadlines), eligibility overview, required documents checklist, application channel, and verified HTTPS official link.
- **Honesty Disclaimer** — clearly states suggestions are guidance only and do NOT constitute official government eligibility approval.
