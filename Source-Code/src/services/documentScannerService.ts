import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import * as SecureStore from 'expo-secure-store';

import { OcrExtractionResult, ScannedDocumentRecord } from '@/types/documentScanner';

const DOCS_STORAGE_KEY = 'gramvia_scanned_documents_v1';
const VAULT_KEY_NAME = 'gramvia_document_vault_key_v1';

export interface ScanPickResult {
  ok: boolean;
  uri?: string;
  cancelled?: boolean;
  message: string;
}

export async function captureDocumentWithCamera(): Promise<ScanPickResult> {
  try {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      return {
        ok: false,
        message:
          'Camera permission is required to scan documents. Please allow camera access in Settings.',
      };
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      allowsEditing: true,
    });

    if (result.canceled || !result.assets?.[0]?.uri) {
      return { ok: false, cancelled: true, message: 'Camera scan cancelled.' };
    }

    return {
      ok: true,
      uri: result.assets[0].uri,
      message: 'Document captured. Review preview and verify details below.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Camera is unavailable on this device. You can select an image from the gallery or add text manually.',
    };
  }
}

export async function pickDocumentFromGallery(): Promise<ScanPickResult> {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return {
        ok: false,
        message:
          'Photo library permission is required to import a document image. Please allow access in Settings.',
      };
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.85,
      allowsEditing: true,
    });

    if (result.canceled || !result.assets?.[0]?.uri) {
      return { ok: false, cancelled: true, message: 'Image selection cancelled.' };
    }

    return {
      ok: true,
      uri: result.assets[0].uri,
      message: 'Document image loaded. Review preview and classify below.',
    };
  } catch {
    return {
      ok: false,
      message:
        'Unable to open photo library on this device. You can still organize document notes manually.',
    };
  }
}

/**
 * Honest OCR adapter:
 * Gramvia does not fabricate OCR text when a native ML Kit / cloud OCR engine
 * is not attached. Citizens can type or paste extracted text manually and run
 * automatic classification immediately.
 */
export async function extractTextFromDocumentImage(
  imageUri: string | undefined,
  manualText: string,
): Promise<OcrExtractionResult> {
  if (manualText.trim().length > 0) {
    return {
      engine: 'manual_assisted',
      text: manualText.trim(),
      statusMessage:
        'Using verified citizen-entered/pasted text for classification (no live OCR engine attached).',
    };
  }

  if (!imageUri) {
    return {
      engine: 'external_pending',
      text: '',
      statusMessage: 'Capture or import a document image first, or enter text notes manually.',
    };
  }

  return {
    engine: 'external_pending',
    text: '',
    statusMessage:
      'On-device OCR requires a native ML Kit / backend OCR integration (not bundled in this build). Enter key heading/text below to auto-classify accurately.',
  };
}

export async function ensureSecureVaultKey(): Promise<'secure_key_indexed' | 'local_app_storage'> {
  try {
    const available = await SecureStore.isAvailableAsync();
    if (!available) {
      return 'local_app_storage';
    }
    const existing = await SecureStore.getItemAsync(VAULT_KEY_NAME);
    if (!existing) {
      const generated = `gv-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      await SecureStore.setItemAsync(VAULT_KEY_NAME, generated);
    }
    return 'secure_key_indexed';
  } catch {
    return 'local_app_storage';
  }
}

export async function loadScannedDocuments(): Promise<ScannedDocumentRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(DOCS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ScannedDocumentRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveScannedDocuments(docs: ScannedDocumentRecord[]): Promise<void> {
  try {
    await AsyncStorage.setItem(DOCS_STORAGE_KEY, JSON.stringify(docs));
  } catch {
    // Ignore storage write errors gracefully.
  }
}
