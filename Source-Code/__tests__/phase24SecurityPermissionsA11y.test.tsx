import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

import { LEARNING_MODULES, PORTAL_TUTORIALS } from '@/data/academy';
import { PUBLIC_DEVELOPMENT_SOURCES } from '@/data/development';
import { GOVERNMENT_SERVICES_CATALOG } from '@/data/governmentServices';
import { PANCHAYAT_KNOWLEDGE_BASE } from '@/data/panchayatKnowledge';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import { containsSensitiveCitizenData } from '@/services/adminService';
import {
  captureDocumentWithCamera,
  pickDocumentFromGallery,
} from '@/services/documentScannerService';
import { scheduleFollowUpReminder } from '@/services/notificationService';
import { darkPalette, highContrastPalette, lightPalette, TOUCH_TARGET_MIN } from '@/theme';
import { meetsWcagAA } from '@/utils/accessibility';
import { captureCurrentGpsLocation } from '@/utils/issueReporting';

describe('Phase 24 QA — Security, Permissions & Accessibility', () => {
  it('enforces HTTPS-only official URLs across all bundled civic datasets', () => {
    const urls: string[] = [];

    for (const entry of PANCHAYAT_KNOWLEDGE_BASE) {
      for (const ref of entry.officialReferenceLinks) {
        urls.push(ref.url);
      }
    }
    for (const srv of GOVERNMENT_SERVICES_CATALOG) {
      urls.push(srv.officialApplicationUrl);
    }
    for (const scheme of GOVERNMENT_SCHEMES) {
      urls.push(scheme.officialApplicationUrl);
    }
    for (const src of PUBLIC_DEVELOPMENT_SOURCES) {
      urls.push(src.officialPortalUrl);
    }
    for (const portal of PORTAL_TUTORIALS) {
      urls.push(portal.officialUrl);
    }

    expect(urls.length).toBeGreaterThan(30);
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\//);
    }

    // No 12-digit Aadhaar-like numbers bundled anywhere in module content
    const allModuleText = LEARNING_MODULES.map((m) => `${m.title} ${m.summary}`).join(' ');
    expect(/\b\d{4}\s\d{4}\s\d{4}\b/.test(allModuleText)).toBe(false);
  });

  it('blocks sensitive citizen identifiers via security validators', () => {
    expect(containsSensitiveCitizenData('1234 5678 9012')).toBe(true);
    expect(containsSensitiveCitizenData('1234-5678-9012')).toBe(true);
    expect(containsSensitiveCitizenData('My OTP is 445566')).toBe(true);
    expect(containsSensitiveCitizenData('IFSC SBIN0001234')).toBe(true);
    expect(containsSensitiveCitizenData('Bank account number here')).toBe(true);
    expect(containsSensitiveCitizenData('Need birth certificate procedure')).toBe(false);
  });

  it('handles denied camera, gallery, location, and notification permissions gracefully', async () => {
    (ImagePicker.requestCameraPermissionsAsync as jest.Mock).mockResolvedValueOnce({
      granted: false,
    });
    const camDenied = await captureDocumentWithCamera();
    expect(camDenied.ok).toBe(false);
    expect(camDenied.message).toContain('Camera permission');

    (ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock).mockResolvedValueOnce({
      granted: false,
    });
    const galDenied = await pickDocumentFromGallery();
    expect(galDenied.ok).toBe(false);
    expect(galDenied.message).toContain('Photo library permission');

    (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValueOnce({
      granted: false,
    });
    const locDenied = await captureCurrentGpsLocation();
    expect(locDenied.ok).toBe(false);
    expect(locDenied.message).toContain('Location permission');

    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValueOnce({
      granted: false,
    });
    const notifDenied = await scheduleFollowUpReminder('Water leak draft', '2027-01-15');
    expect(notifDenied.ok).toBe(false);
    expect(notifDenied.message).toContain('Notification permission');
  });

  it('passes WCAG AA contrast ratios across Light, Dark, and High Contrast palettes', () => {
    expect(TOUCH_TARGET_MIN).toBeGreaterThanOrEqual(44);

    for (const palette of [lightPalette, darkPalette, highContrastPalette]) {
      expect(meetsWcagAA(palette.textPrimary, palette.background)).toBe(true);
      expect(meetsWcagAA(palette.textSecondary, palette.background)).toBe(true);
      expect(meetsWcagAA(palette.onPrimary, palette.primary)).toBe(true);
      expect(meetsWcagAA(palette.onSecondary, palette.secondary)).toBe(true);
    }
  });
});
