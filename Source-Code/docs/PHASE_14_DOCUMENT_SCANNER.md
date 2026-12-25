# Gramvia — Phase 14 Smart Document Scanner

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 14 — Smart Document Scanner

## Capabilities (`src/components/DocumentScannerTool.tsx`, route `/scanner`)

- **Camera Scanning & Gallery Import (`src/services/documentScannerService.ts`)** — powered by `expo-image-picker` with explicit runtime permission requests configured in `app.json` (camera & photo permissions requested only when tapped).
- **Honest OCR Adapter** — explicitly notes when no native ML Kit / cloud OCR binary is bundled; citizens can type or paste document headings/text for instant classification with zero fabricated OCR output.
- **Automatic Document Classification (`src/utils/documentClassifier.ts`)** — deterministic keyword classifier identifying Property Tax Receipts, Land Records (Patta/EC), Certificates, Utility Bills, Application/Complaint Letters, Family/Ration Card Notes, and Other Documents with confidence indicator and manual override.
- **Preview & Privacy Protection** — inline image preview, extracted text preview, and real-time `detectSensitiveData()` warning if Aadhaar numbers, OTP references, or banking credentials (PIN/CVV/IFSC) are detected.
- **Secure Storage** — manages a vault key marker in `expo-secure-store` (gracefully falling back to local storage where unavailable) and persists document metadata locally in `AsyncStorage` (`gramvia_scanned_documents_v1`) with one-tap deletion.
- **Document Organization** — search by title/notes/tags/text, filter by category folder, and sort by Newest, Oldest, or Title.
