# Gramvia — Phase 16 Application Tracking

**Application:** Gramvia — *Your Village. Your Rights. Your Digital Guide.*  
**Phase:** 16 — Application Tracking

## Features (`src/screens/MyActivityScreen.tsx`, `src/components/ApplicationTrackerPanel.tsx`)

- **3 Organized Views inside My Activity:**
  1. **Issue Drafts** — local village issue drafts with photos, GPS coordinates, and `GV-DRF-...` reference IDs.
  2. **Tracking** — log applications or complaints submitted externally, enter the real acknowledgment number received, record follow-up dates, schedule local reminder notifications, and append status timeline updates.
  3. **History** — unified personal activity feed combining tracked entries, issue drafts, saved prepared letters, and recently viewed guides.
- **Follow-up Reminders & Notifications (`src/services/notificationService.ts`)** — uses `expo-notifications` (`~58.1.12`) to schedule optional device reminders at 09:00 AM on the chosen follow-up date, with explicit permission requests and Overdue / Due Soon / Upcoming badges (`src/utils/tracking.ts`).
- **Status Timelines** — chronological per-record timeline supporting `Draft Prepared`, `Submitted Externally (User Logged)`, `Follow-up Noted`, and `Marked Closed`.

## Strict Honesty Rule

Every tracking entry clearly displays **`Local Record — Not Official Sync`** (never `Verified Official Status` unless returned by a real live government integration). Direct portal verification buttons open the official Tamil Nadu portals (`tnesevai.tn.gov.in`, `cmhelpline.tnega.org`).
