import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { buildMongoConnectionOptions, validateMongoUri } from '../server/config/database';
import { loadServerConfig } from '../server/config/env';
import { SCHEMA_POLICIES } from '../server/models/schemas';
import { ALL_API_ROUTES_COUNT, PUBLIC_AND_USER_ROUTE_SPECS } from '../server/routes/apiRoutes';
import { createAuthClaims, verifyAuthClaims } from '../server/services/authService';
import {
  buildMapsFallbackUrl,
  createDigiLockerAuthRequest,
  getIntegrationStatuses,
  invokeAiAssistant,
  invokeBhashiniPipeline,
  lookupMapsPlace,
} from '../server/services/integrationAdapters';

import { IntegrationsHubScreen } from '@/screens';
import { apiRequest, isAllowedApiBaseUrl } from '@/services/backendApiClient';
import {
  clearAllSecureSessions,
  getSecureItem,
  isAllowedToStore,
  setSecureItem,
} from '@/services/secureStorageService';
import { AppProvider } from '@/store/AppContext';
import { ThemeProvider } from '@/theme';

function wrap(ui: React.ReactElement) {
  return (
    <ThemeProvider initialMode="light">
      <AppProvider initialOnboardingCompleted skipHydration>
        {ui}
      </AppProvider>
    </ThemeProvider>
  );
}

describe('Phase 23 Backend & Integrations', () => {
  it('loads server config without exposing secrets and validates MongoDB settings', () => {
    const unconfigured = loadServerConfig({});
    expect(unconfigured.jwtSecretConfigured).toBe(false);
    expect(unconfigured.integrations.ai.configured).toBe(false);
    expect(unconfigured.integrations.maps.configured).toBe(false);
    expect(unconfigured.integrations.digilocker.configured).toBe(false);
    expect(unconfigured.integrations.bhashini.configured).toBe(false);

    const configured = loadServerConfig({
      PORT: '8080',
      NODE_ENV: 'production',
      JWT_SECRET: 'super-long-random-production-secret',
      AI_PROVIDER_URL: 'https://ai.example.org/query',
      AI_API_KEY: 'key-123',
      MAPS_API_KEY: 'maps-key',
      DIGILOCKER_CLIENT_ID: 'dl-client',
      DIGILOCKER_REDIRECT_URI: 'https://app.example.org/callback',
      BHASHINI_USER_ID: 'bh-user',
      BHASHINI_API_KEY: 'bh-key',
    });
    expect(configured.port).toBe(8080);
    expect(configured.jwtSecretConfigured).toBe(true);
    expect(configured.integrations.ai.configured).toBe(true);
    expect(configured.integrations.maps.configured).toBe(true);
    expect(configured.integrations.digilocker.configured).toBe(true);
    expect(configured.integrations.bhashini.configured).toBe(true);

    expect(validateMongoUri('mongodb://localhost:27017/gramvia')).toBe(true);
    expect(validateMongoUri('mongodb+srv://cluster.example.net/gramvia')).toBe(true);
    expect(validateMongoUri('http://invalid')).toBe(false);
    expect(buildMongoConnectionOptions('production').autoIndex).toBe(false);
    expect(SCHEMA_POLICIES.forbiddenFields).toContain('aadhaar');
    expect(ALL_API_ROUTES_COUNT).toBeGreaterThanOrEqual(20);
    expect(PUBLIC_AND_USER_ROUTE_SPECS.some((r) => r.path === '/api/v1/health')).toBe(true);
  });

  it('validates JWT auth claims and expiry strictly', () => {
    const claims = createAuthClaims({
      userId: 'user-1',
      role: 'editor',
      displayName: 'Editor',
      nowEpochSeconds: 1000,
      ttlSeconds: 3600,
    });
    expect(verifyAuthClaims(claims, 2000).valid).toBe(true);
    expect(verifyAuthClaims(claims, 5000).valid).toBe(false);
    expect(verifyAuthClaims({ ...claims, iss: 'other' }, 2000).valid).toBe(false);
  });

  it('returns honest not_configured statuses and calls configured adapters safely', async () => {
    const emptyCfg = loadServerConfig({});
    expect(getIntegrationStatuses(emptyCfg)).toHaveLength(4);

    expect(
      (await invokeAiAssistant(emptyCfg, { prompt: 'What is Gram Sabha?', language: 'en' })).status,
    ).toBe('not_configured');
    expect((await lookupMapsPlace(emptyCfg, { query: 'Madurai BDO Office' })).status).toBe(
      'not_configured',
    );
    expect(buildMapsFallbackUrl('Madurai BDO Office')).toContain('https://www.google.com/maps/');
    expect(createDigiLockerAuthRequest(emptyCfg, { state: 'abcdef1234' }).status).toBe(
      'not_configured',
    );
    expect(
      (
        await invokeBhashiniPipeline(emptyCfg, {
          text: 'Hello',
          sourceLanguage: 'en',
          targetLanguage: 'ta',
        })
      ).status,
    ).toBe('not_configured');

    const fullCfg = loadServerConfig({
      AI_PROVIDER_URL: 'https://ai.example.org/query',
      AI_API_KEY: 'k',
      DIGILOCKER_CLIENT_ID: 'dl-id',
      DIGILOCKER_REDIRECT_URI: 'https://app.example.org/cb',
      BHASHINI_USER_ID: 'u',
      BHASHINI_API_KEY: 'k',
    });

    const dlUrl = createDigiLockerAuthRequest(fullCfg, {
      clientId: 'dl-id',
      state: 'secure-state-123',
    });
    expect(dlUrl.ok).toBe(true);
    expect(dlUrl.data?.authorizationUrl).toContain('https://api.digitallocker.gov.in');

    const aiOk = await invokeAiAssistant(
      fullCfg,
      { prompt: 'Gram Sabha', language: 'en', apiKey: 'k' },
      jest.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({ reply: 'Gram Sabha is a village assembly.' }),
      })) as unknown as typeof fetch,
    );
    expect(aiOk.ok).toBe(true);
    expect(aiOk.data?.reply).toContain('Gram Sabha');

    const bhOk = await invokeBhashiniPipeline(
      fullCfg,
      { text: 'Hello', sourceLanguage: 'en', targetLanguage: 'ta', userId: 'u', apiKey: 'k' },
      jest.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({ translatedText: 'வணக்கம்' }),
      })) as unknown as typeof fetch,
    );
    expect(bhOk.ok).toBe(true);
    expect(bhOk.data?.translatedText).toBe('வணக்கம்');
  });

  it('guards Expo SecureStore and API client URLs', async () => {
    expect(isAllowedToStore('1234 5678 9012')).toBe(false);
    expect(isAllowedToStore('otp-123456')).toBe(false);
    expect(isAllowedToStore('jwt.header.payload')).toBe(true);

    expect(await setSecureItem('gramvia_auth_token_v1', '1234 5678 9012')).toBe(false);
    expect(await setSecureItem('gramvia_auth_token_v1', 'signed-session-token')).toBe(true);
    expect(await getSecureItem('gramvia_auth_token_v1')).toBe('signed-session-token');

    expect(isAllowedApiBaseUrl('https://api.example.org/api/v1')).toBe(true);
    expect(isAllowedApiBaseUrl('http://localhost:5000/api/v1')).toBe(true);
    expect(isAllowedApiBaseUrl('http://remote-insecure.example.org')).toBe(false);

    const rejected = await apiRequest({
      baseUrl: 'http://remote-insecure.example.org',
      path: '/health',
    });
    expect(rejected.ok).toBe(false);

    const okRes = await apiRequest<{ ok: boolean }>({
      baseUrl: 'https://api.example.org/api/v1',
      path: '/health',
      attachAuthToken: true,
      fetchFn: jest.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({ ok: true }),
      })) as unknown as typeof fetch,
    });
    expect(okRes.ok).toBe(true);

    await clearAllSecureSessions();
    expect(await getSecureItem('gramvia_auth_token_v1')).toBeNull();
  });

  it('renders IntegrationsHubScreen with SecureStore status and integration cards', async () => {
    await render(wrap(<IntegrationsHubScreen />));

    expect(screen.getByText('Backend & Authorized Integrations')).toBeTruthy();
    expect(screen.getByText('AI Civic Assistant')).toBeTruthy();
    expect(screen.getByText('Maps & Directions')).toBeTruthy();
    expect(screen.getByText('DigiLocker (Authorized OAuth2)')).toBeTruthy();
    expect(screen.getByText('BHASHINI (EN / தமிழ் / हिन्दी)')).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByText('SecureStore Ready')).toBeTruthy();
    });

    await fireEvent.press(screen.getByRole('button', { name: 'Clear Stored Auth Tokens' }));
    expect(screen.getByText('All secure auth tokens cleared from this device.')).toBeTruthy();
  });
});
