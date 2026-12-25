import * as SecureStore from 'expo-secure-store';

export type AllowedSecureKey =
  'gramvia_auth_token_v1' | 'gramvia_refresh_token_v1' | 'gramvia_digilocker_state_v1';

const SENSITIVE_PATTERN = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const SENSITIVE_KEYWORDS = /\b(aadhaar|aadhar|otp|cvv|pin|bank account|ifsc)\b/i;

export async function isSecureStorageAvailable(): Promise<boolean> {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

export function isAllowedToStore(value: string): boolean {
  if (!value.trim()) return false;
  if (SENSITIVE_PATTERN.test(value)) return false;
  if (SENSITIVE_KEYWORDS.test(value)) return false;
  return true;
}

export async function setSecureItem(key: AllowedSecureKey, value: string): Promise<boolean> {
  if (!isAllowedToStore(value)) {
    return false;
  }
  try {
    const available = await isSecureStorageAvailable();
    if (!available) return false;
    await SecureStore.setItemAsync(key, value);
    return true;
  } catch {
    return false;
  }
}

export async function getSecureItem(key: AllowedSecureKey): Promise<string | null> {
  try {
    const available = await isSecureStorageAvailable();
    if (!available) return null;
    return await SecureStore.getItemAsync(key);
  } catch {
    return null;
  }
}

export async function deleteSecureItem(key: AllowedSecureKey): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    // Ignore delete failures safely.
  }
}

export async function clearAllSecureSessions(): Promise<void> {
  await Promise.all([
    deleteSecureItem('gramvia_auth_token_v1'),
    deleteSecureItem('gramvia_refresh_token_v1'),
    deleteSecureItem('gramvia_digilocker_state_v1'),
  ]);
}
