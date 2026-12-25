import { isHttpsUrl, ServerConfig } from '../config/env';

export type IntegrationProviderId = 'ai' | 'maps' | 'digilocker' | 'bhashini';

export interface IntegrationStatusSummary {
  id: IntegrationProviderId;
  name: string;
  configured: boolean;
  authorizationRequired: string;
  officialDocsUrl: string;
  fallbackBehavior: string;
}

export interface AdapterResult<T> {
  ok: boolean;
  status: 'ok' | 'not_configured' | 'error';
  data?: T;
  error?: string;
}

export function getIntegrationStatuses(config: ServerConfig): IntegrationStatusSummary[] {
  return [
    {
      id: 'ai',
      name: 'AI Civic Assistant Provider',
      configured: config.integrations.ai.configured,
      authorizationRequired: 'AI_PROVIDER_URL (HTTPS) + AI_API_KEY in server .env',
      officialDocsUrl: 'https://ai.google.dev/',
      fallbackBehavior: 'Uses Gramvia offline grounded knowledge-base responder.',
    },
    {
      id: 'maps',
      name: 'Maps & Directions API',
      configured: config.integrations.maps.configured,
      authorizationRequired: 'MAPS_API_KEY in server .env',
      officialDocsUrl: 'https://developers.google.com/maps',
      fallbackBehavior: 'Opens official Google Maps HTTPS search & directions links directly.',
    },
    {
      id: 'digilocker',
      name: 'DigiLocker (Authorized OAuth2)',
      configured: config.integrations.digilocker.configured,
      authorizationRequired:
        'DIGILOCKER_CLIENT_ID + HTTPS DIGILOCKER_REDIRECT_URI (API Setu partner approval)',
      officialDocsUrl: 'https://www.digilocker.gov.in/',
      fallbackBehavior: 'Directs citizens to open the official DigiLocker app/portal directly.',
    },
    {
      id: 'bhashini',
      name: 'BHASHINI (EN / தமிழ் / हिन्दी Voice & Translation)',
      configured: config.integrations.bhashini.configured,
      authorizationRequired: 'BHASHINI_USER_ID + BHASHINI_API_KEY (Digital India BHASHINI)',
      officialDocsUrl: 'https://bhashini.gov.in/',
      fallbackBehavior: 'Uses on-device Expo Speech TTS and local EN/TA/HI dictionary.',
    },
  ];
}

export async function invokeAiAssistant(
  config: ServerConfig,
  input: { prompt: string; language: 'en' | 'ta' | 'hi'; apiKey?: string },
  fetchFn: typeof fetch = fetch,
): Promise<AdapterResult<{ reply: string }>> {
  if (!config.integrations.ai.configured || !isHttpsUrl(config.integrations.ai.providerUrl)) {
    return {
      ok: false,
      status: 'not_configured',
      error: 'AI provider is not configured on the server; use offline grounded assistant.',
    };
  }
  if (!input.prompt.trim()) {
    return { ok: false, status: 'error', error: 'Prompt must not be empty.' };
  }

  try {
    const response = await fetchFn(config.integrations.ai.providerUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(input.apiKey ? { Authorization: `Bearer ${input.apiKey}` } : {}),
      },
      body: JSON.stringify({
        prompt: input.prompt.trim(),
        language: input.language,
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        error: `AI provider returned HTTP ${response.status}.`,
      };
    }

    const payload = (await response.json()) as { reply?: string };
    if (!payload.reply) {
      return { ok: false, status: 'error', error: 'AI provider returned empty content.' };
    }
    return { ok: true, status: 'ok', data: { reply: payload.reply } };
  } catch {
    return { ok: false, status: 'error', error: 'Unable to reach AI provider.' };
  }
}

export function buildMapsFallbackUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.trim())}`;
}

export async function lookupMapsPlace(
  config: ServerConfig,
  input: { query: string; apiKey?: string },
  fetchFn: typeof fetch = fetch,
): Promise<AdapterResult<{ label: string; mapsUrl: string }>> {
  const cleanQuery = input.query.trim();
  if (!cleanQuery) {
    return { ok: false, status: 'error', error: 'Search query is required.' };
  }
  const fallbackUrl = buildMapsFallbackUrl(cleanQuery);

  if (!config.integrations.maps.configured || !input.apiKey) {
    return {
      ok: false,
      status: 'not_configured',
      data: { label: cleanQuery, mapsUrl: fallbackUrl },
      error: 'Maps API key not configured; use the direct Google Maps HTTPS link.',
    };
  }

  try {
    const endpoint = `${config.integrations.maps.providerUrl}/geocode/json?address=${encodeURIComponent(cleanQuery)}&key=${encodeURIComponent(input.apiKey)}`;
    const response = await fetchFn(endpoint);
    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        data: { label: cleanQuery, mapsUrl: fallbackUrl },
        error: `Maps API returned HTTP ${response.status}.`,
      };
    }
    return { ok: true, status: 'ok', data: { label: cleanQuery, mapsUrl: fallbackUrl } };
  } catch {
    return {
      ok: false,
      status: 'error',
      data: { label: cleanQuery, mapsUrl: fallbackUrl },
      error: 'Unable to reach Maps API.',
    };
  }
}

export function createDigiLockerAuthRequest(
  config: ServerConfig,
  input: { clientId?: string; state: string },
): AdapterResult<{ authorizationUrl: string }> {
  if (
    !config.integrations.digilocker.configured ||
    !input.clientId?.trim() ||
    !isHttpsUrl(config.integrations.digilocker.redirectUri)
  ) {
    return {
      ok: false,
      status: 'not_configured',
      error:
        'DigiLocker partner OAuth2 credentials are not configured. Direct citizens to https://www.digilocker.gov.in/.',
    };
  }
  if (input.state.trim().length < 8) {
    return {
      ok: false,
      status: 'error',
      error: 'OAuth2 state parameter must be at least 8 characters for CSRF protection.',
    };
  }

  const base = config.integrations.digilocker.apiBaseUrl.replace(/\/+$/, '');
  const authorizationUrl =
    `${base}/public/oauth2/1/authorize?response_type=code` +
    `&client_id=${encodeURIComponent(input.clientId.trim())}` +
    `&redirect_uri=${encodeURIComponent(config.integrations.digilocker.redirectUri)}` +
    `&state=${encodeURIComponent(input.state.trim())}`;

  return { ok: true, status: 'ok', data: { authorizationUrl } };
}

export async function invokeBhashiniPipeline(
  config: ServerConfig,
  input: {
    text: string;
    sourceLanguage: 'en' | 'ta' | 'hi';
    targetLanguage: 'en' | 'ta' | 'hi';
    userId?: string;
    apiKey?: string;
  },
  fetchFn: typeof fetch = fetch,
): Promise<AdapterResult<{ translatedText: string }>> {
  if (
    !config.integrations.bhashini.configured ||
    !input.userId?.trim() ||
    !input.apiKey?.trim() ||
    !isHttpsUrl(config.integrations.bhashini.pipelineUrl)
  ) {
    return {
      ok: false,
      status: 'not_configured',
      error: 'BHASHINI credentials are not configured; using local dictionary and device TTS.',
    };
  }
  if (!input.text.trim()) {
    return { ok: false, status: 'error', error: 'Input text is required.' };
  }

  try {
    const response = await fetchFn(config.integrations.bhashini.pipelineUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        userID: input.userId.trim(),
        ulcaApiKey: input.apiKey.trim(),
      },
      body: JSON.stringify({
        sourceLanguage: input.sourceLanguage,
        targetLanguage: input.targetLanguage,
        text: input.text.trim(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        error: `BHASHINI returned HTTP ${response.status}.`,
      };
    }

    const payload = (await response.json()) as { translatedText?: string };
    if (!payload.translatedText) {
      return { ok: false, status: 'error', error: 'BHASHINI response lacked translatedText.' };
    }
    return { ok: true, status: 'ok', data: { translatedText: payload.translatedText } };
  } catch {
    return { ok: false, status: 'error', error: 'Unable to reach BHASHINI endpoint.' };
  }
}
