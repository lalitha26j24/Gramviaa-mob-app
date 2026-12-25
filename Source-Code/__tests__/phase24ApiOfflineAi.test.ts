import { generateAssistantReply } from '@/services/aiAssistantService';
import { apiRequest } from '@/services/backendApiClient';
import { attemptSyncWithBackend, createSyncQueueItem } from '@/services/offlineSyncService';
import { clearAllSecureSessions, setSecureItem } from '@/services/secureStorageService';

describe('Phase 24 QA — APIs, Offline Mode & AI Assistant', () => {
  afterEach(async () => {
    await clearAllSecureSessions();
  });

  it('handles HTTP errors, network failures, and Bearer auth attachment in apiRequest', async () => {
    // Rejects remote non-HTTPS URL
    const insecure = await apiRequest({
      baseUrl: 'http://remote.example.org/api/v1',
      path: '/guides',
    });
    expect(insecure.ok).toBe(false);
    expect(insecure.status).toBe(0);

    // Network exception returns honest offline error
    const offline = await apiRequest({
      baseUrl: 'https://api.example.org/api/v1',
      path: '/guides',
      fetchFn: jest.fn(async () => {
        throw new Error('Network down');
      }) as unknown as typeof fetch,
    });
    expect(offline.ok).toBe(false);
    expect(offline.error).toContain('offline');

    // HTTP 500 returns structured failure
    const serverErr = await apiRequest({
      baseUrl: 'https://api.example.org/api/v1',
      path: '/guides',
      fetchFn: jest.fn(async () => ({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Internal' }),
      })) as unknown as typeof fetch,
    });
    expect(serverErr.ok).toBe(false);
    expect(serverErr.status).toBe(500);

    // Attaches Bearer token from SecureStore when authorized
    await setSecureItem('gramvia_auth_token_v1', 'qa-test-jwt');
    const mockFetch = jest.fn(async (_url: string, init?: RequestInit) => {
      const headers = init?.headers as Record<string, string>;
      expect(headers.Authorization).toBe('Bearer qa-test-jwt');
      return { ok: true, status: 200, json: async () => ({ ok: true }) };
    }) as unknown as typeof fetch;

    const authorized = await apiRequest({
      baseUrl: 'https://api.example.org/api/v1',
      path: '/sync',
      method: 'POST',
      body: { items: [] },
      attachAuthToken: true,
      fetchFn: mockFetch,
    });
    expect(authorized.ok).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('preserves offline queue integrity and never fakes cloud sync', async () => {
    const queue = [
      createSyncQueueItem('guide', 'Birth registration guide', 'save'),
      createSyncQueueItem('complaint_draft', 'Streetlight draft GV-DRF-SL', 'save'),
    ];

    const noEndpoint = await attemptSyncWithBackend(queue, { apiBaseUrl: '' });
    expect(noEndpoint.meta.mode).toBe('offline_local_only');
    expect(noEndpoint.updatedQueue.every((item) => item.status === 'pending_local')).toBe(true);

    const http503 = await attemptSyncWithBackend(queue, {
      apiBaseUrl: 'https://api.example.org/api/v1',
      fetchFn: jest.fn(async () => ({ ok: false, status: 503 })) as unknown as typeof fetch,
    });
    expect(http503.updatedQueue.every((item) => item.status === 'failed_offline')).toBe(true);

    const http200 = await attemptSyncWithBackend(queue, {
      apiBaseUrl: 'https://api.example.org/api/v1',
      fetchFn: jest.fn(async () => ({ ok: true, status: 200 })) as unknown as typeof fetch,
    });
    expect(http200.meta.mode).toBe('backend_connected');
    expect(http200.updatedQueue.every((item) => item.status === 'synced')).toBe(true);
  });

  it('provides grounded AI replies with HTTPS citations and honest fallback for unknown queries', () => {
    const safetyReply = generateAssistantReply('Should I share my Aadhaar OTP?');
    expect(safetyReply.intent).toBe('privacy_safety');
    expect(safetyReply.text.toLowerCase()).toContain('otp');

    const serviceReply = generateAssistantReply('Documents for drinking water connection');
    expect(serviceReply.references?.length).toBeGreaterThan(0);
    for (const ref of serviceReply.references ?? []) {
      expect(ref.url).toMatch(/^https:\/\//);
    }

    const fallback = generateAssistantReply('zxqvw random unrelated query 9999');
    expect(fallback.intent).toBe('fallback');
    expect(fallback.text).toContain('could not find an exact verified match');
    for (const ref of fallback.references ?? []) {
      expect(ref.url).toMatch(/^https:\/\//);
    }
  });
});
