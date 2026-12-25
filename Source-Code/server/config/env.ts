export interface ServerEnvMap {
  [key: string]: string | undefined;
}

export interface ServerConfig {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  mongodbUri: string;
  jwtSecretConfigured: boolean;
  jwtExpiresIn: string;
  corsAllowedOrigins: string[];
  integrations: {
    ai: {
      providerUrl: string;
      apiKeyConfigured: boolean;
      configured: boolean;
    };
    maps: {
      providerUrl: string;
      apiKeyConfigured: boolean;
      configured: boolean;
    };
    digilocker: {
      apiBaseUrl: string;
      clientIdConfigured: boolean;
      redirectUri: string;
      configured: boolean;
    };
    bhashini: {
      pipelineUrl: string;
      userIdConfigured: boolean;
      apiKeyConfigured: boolean;
      configured: boolean;
    };
  };
}

const HTTPS_URL_PATTERN = /^https:\/\/[^\s/$.?#].[^\s]*$/i;

export function isHttpsUrl(value: string): boolean {
  return HTTPS_URL_PATTERN.test(value.trim());
}

function parsePort(raw: string | undefined): number {
  const parsed = raw ? parseInt(raw, 10) : 5000;
  return Number.isInteger(parsed) && parsed > 0 && parsed <= 65535 ? parsed : 5000;
}

/**
 * Loads server configuration from an env map WITHOUT returning or logging secret values.
 * Secrets are only exposed as boolean *Configured flags for safe diagnostics.
 */
export function loadServerConfig(env: ServerEnvMap): ServerConfig {
  const rawNodeEnv = env.NODE_ENV;
  const nodeEnv: ServerConfig['nodeEnv'] =
    rawNodeEnv === 'production' || rawNodeEnv === 'test' ? rawNodeEnv : 'development';

  const mongodbUri = (env.MONGODB_URI || 'mongodb://localhost:27017/gramvia').trim();
  const jwtSecret = (env.JWT_SECRET || '').trim();
  const jwtSecretConfigured =
    jwtSecret.length >= 16 && jwtSecret !== 'replace-with-strong-random-secret';

  const corsAllowedOrigins = (env.CORS_ALLOWED_ORIGINS || 'http://localhost:8081')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const aiUrl = (env.AI_PROVIDER_URL || '').trim();
  const aiKey = (env.AI_API_KEY || '').trim();

  const mapsUrl = (env.MAPS_PROVIDER_URL || 'https://maps.googleapis.com/maps/api').trim();
  const mapsKey = (env.MAPS_API_KEY || '').trim();

  const digiBase = (env.DIGILOCKER_API_BASE_URL || 'https://api.digitallocker.gov.in').trim();
  const digiClientId = (env.DIGILOCKER_CLIENT_ID || '').trim();
  const digiRedirect = (env.DIGILOCKER_REDIRECT_URI || '').trim();

  const bhashiniUrl = (
    env.BHASHINI_PIPELINE_URL || 'https://dhruva-api.bhashini.gov.in/services/inference/pipeline'
  ).trim();
  const bhashiniUserId = (env.BHASHINI_USER_ID || '').trim();
  const bhashiniKey = (env.BHASHINI_API_KEY || '').trim();

  return {
    port: parsePort(env.PORT),
    nodeEnv,
    mongodbUri,
    jwtSecretConfigured,
    jwtExpiresIn: (env.JWT_EXPIRES_IN || '7d').trim(),
    corsAllowedOrigins,
    integrations: {
      ai: {
        providerUrl: aiUrl,
        apiKeyConfigured: Boolean(aiKey),
        configured: isHttpsUrl(aiUrl) && Boolean(aiKey),
      },
      maps: {
        providerUrl: mapsUrl,
        apiKeyConfigured: Boolean(mapsKey),
        configured: isHttpsUrl(mapsUrl) && Boolean(mapsKey),
      },
      digilocker: {
        apiBaseUrl: digiBase,
        clientIdConfigured: Boolean(digiClientId),
        redirectUri: digiRedirect,
        configured: isHttpsUrl(digiBase) && Boolean(digiClientId) && isHttpsUrl(digiRedirect),
      },
      bhashini: {
        pipelineUrl: bhashiniUrl,
        userIdConfigured: Boolean(bhashiniUserId),
        apiKeyConfigured: Boolean(bhashiniKey),
        configured: isHttpsUrl(bhashiniUrl) && Boolean(bhashiniUserId) && Boolean(bhashiniKey),
      },
    },
  };
}
