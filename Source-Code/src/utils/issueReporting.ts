import * as Location from 'expo-location';

import { IssueCategory, IssueCoordinates } from '@/types';

const CATEGORY_PREFIX: Record<IssueCategory, string> = {
  roads: 'RD',
  drinking_water: 'WT',
  drainage: 'DR',
  streetlights: 'SL',
  garbage: 'GB',
  infrastructure: 'IN',
  sanitation: 'SN',
  other: 'OT',
};

/**
 * Generates an unmistakable local DRAFT reference ID.
 * Never mistaken for an official government portal ticket number.
 */
export function generateLocalDraftReferenceId(
  category: IssueCategory,
  date: Date = new Date(),
  suffix?: string,
): string {
  const yyyy = String(date.getFullYear());
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const code = CATEGORY_PREFIX[category] ?? 'OT';
  const rand = suffix ?? String(Math.floor(1000 + Math.random() * 9000));
  return `GV-DRF-${code}-${yyyy}${mm}${dd}-${rand}`;
}

export function formatCoordinates(coords: IssueCoordinates): string {
  const lat = coords.latitude.toFixed(5);
  const lng = coords.longitude.toFixed(5);
  const acc =
    typeof coords.accuracyMeters === 'number' ? ` (±${Math.round(coords.accuracyMeters)}m)` : '';
  return `${lat}, ${lng}${acc}`;
}

export interface GpsCaptureResult {
  ok: boolean;
  coordinates?: IssueCoordinates;
  message: string;
}

export async function captureCurrentGpsLocation(): Promise<GpsCaptureResult> {
  try {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) {
      return {
        ok: false,
        message:
          'Location permission is required to attach GPS coordinates. You can still type a street landmark manually.',
      };
    }

    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      ok: true,
      coordinates: {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracyMeters: pos.coords.accuracy ?? undefined,
      },
      message: 'GPS location attached to this local draft.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Unable to read GPS location on this device right now. Add a clear street/ward landmark instead.',
    };
  }
}
