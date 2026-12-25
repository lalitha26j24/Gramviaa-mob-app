import { getSecureItem } from '@/services/secureStorageService';
import { fetchWithTimeout, getLowBandwidthPolicy } from '@/utils/networkPolicy';

export interface BackendResponse<T> {
  ok: boolean;
  status: number;
  data?: T;
  error?: string;
}

export interface ServerHealthPayload {
  ok: boolean;
  service: string;
  databaseConnected: boolean;
  integrations: {
    ai: boolean;
    maps: boolean;
    digilocker: boolean;
    bhashini: boolean;
  };
}

export function isAllowedApiBaseUrl(url: string): boolean {
  const clean = url.trim();
  if (!clean) return false;
  return (
    /^https:\/\/[^\s/$.?#].[^\s]*$/i.test(clean) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(clean)
  );
}

export async function apiRequest<T>(params: {
  baseUrl: string;
  path: string;
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  attachAuthToken?: boolean;
  dataSaverEnabled?: boolean;
  fetchFn?: typeof fetch;
}): Promise<BackendResponse<T>> {
  const cleanBase = params.baseUrl.trim().replace(/\/+$/, '');
  if (!isAllowedApiBaseUrl(cleanBase)) {
    return {
      ok: false,
      status: 0,
      error: 'API base URL must use HTTPS (or localhost for local development).',
    };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (params.attachAuthToken) {
    const token = await getSecureItem('gramvia_auth_token_v1');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const policy = getLowBandwidthPolicy(Boolean(params.dataSaverEnabled));
  const cleanPath = params.path.startsWith('/') ? params.path : `/${params.path}`;

  try {
    const response = await fetchWithTimeout(
      `${cleanBase}${cleanPath}`,
      {
        method: params.method ?? 'GET',
        headers,
        body: params.body !== undefined ? JSON.stringify(params.body) : undefined,
      },
      policy.requestTimeoutMs,
      params.fetchFn,
    );

    const payload = (await response.json().catch(() => undefined)) as T | undefined;
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data: payload,
        error: `Server responded with HTTP ${response.status}.`,
      };
    }

    return { ok: true, status: response.status, data: payload };
  } catch {
    return {
      ok: false,
      status: 0,
      error: 'Backend server unreachable — Gramvia continues working offline.',
    };
  }
}

export async function checkBackendHealth(
  baseUrl: string,
  fetchFn?: typeof fetch,
): Promise<BackendResponse<ServerHealthPayload>> {
  return apiRequest<ServerHealthPayload>({
    baseUrl,
    path: '/health',
    method: 'GET',
    fetchFn,
  });
}
