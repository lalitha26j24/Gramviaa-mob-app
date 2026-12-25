import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

import { TrackedRecord } from '@/types/tracking';
import { isValidIsoDate } from '@/utils/tracking';

const TRACKED_STORAGE_KEY = 'gramvia_tracked_records_v1';

export interface NotificationResult {
  ok: boolean;
  notificationId?: string;
  message: string;
}

export async function scheduleFollowUpReminder(
  title: string,
  followUpDate: string,
): Promise<NotificationResult> {
  if (!isValidIsoDate(followUpDate)) {
    return {
      ok: false,
      message: 'Please enter a valid follow-up date in YYYY-MM-DD format.',
    };
  }

  try {
    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) {
      return {
        ok: false,
        message:
          'Notification permission was not granted. The follow-up date is still saved inside My Activity.',
      };
    }

    const triggerDate = new Date(`${followUpDate}T09:00:00`);
    if (triggerDate.getTime() <= Date.now()) {
      return {
        ok: false,
        message:
          'Follow-up date is in the past or already passed today. Choose a future date for a device alert.',
      };
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Gramvia Follow-up Reminder',
        body: `Personal reminder to follow up on: ${title}`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
      },
    });

    return {
      ok: true,
      notificationId: id,
      message: `Local reminder scheduled for ${followUpDate} at 09:00 AM.`,
    };
  } catch {
    return {
      ok: false,
      message:
        'Device notifications are unavailable in this runtime. Your follow-up date is still tracked locally inside My Activity.',
    };
  }
}

export async function cancelScheduledReminder(notificationId: string | undefined): Promise<void> {
  if (!notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {
    // Ignore cancellation failures gracefully.
  }
}

export async function loadTrackedRecords(): Promise<TrackedRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(TRACKED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as TrackedRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveTrackedRecords(records: TrackedRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TRACKED_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore write failures safely.
  }
}
