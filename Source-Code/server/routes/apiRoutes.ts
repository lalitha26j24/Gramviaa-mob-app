import { ADMIN_ROUTE_SPECS } from './adminRoutes';

export interface ApiRouteSpec {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  authRequired: boolean;
  description: string;
}

export const PUBLIC_AND_USER_ROUTE_SPECS: readonly ApiRouteSpec[] = [
  {
    method: 'GET',
    path: '/api/v1/health',
    authRequired: false,
    description: 'Server health, database connectivity state, and non-secret integration flags.',
  },
  {
    method: 'POST',
    path: '/api/v1/auth/login',
    authRequired: false,
    description: 'Verify credentials server-side and issue a signed JWT bearer token.',
  },
  {
    method: 'GET',
    path: '/api/v1/guides',
    authRequired: false,
    description: 'Fetch verified Panchayat and civic service guides.',
  },
  {
    method: 'GET',
    path: '/api/v1/schemes',
    authRequired: false,
    description: 'Fetch Central and Tamil Nadu welfare schemes with HTTPS sources.',
  },
  {
    method: 'GET',
    path: '/api/v1/announcements',
    authRequired: false,
    description: 'Fetch published citizen notices with verification metadata.',
  },
  {
    method: 'POST',
    path: '/api/v1/sync',
    authRequired: true,
    description: 'Sync offline checklists/drafts for authenticated family profiles.',
  },
  {
    method: 'POST',
    path: '/api/v1/feedback',
    authRequired: false,
    description: 'Submit non-PII citizen feedback (rejects Aadhaar/OTP/bank details).',
  },
  {
    method: 'GET',
    path: '/api/v1/integrations/status',
    authRequired: false,
    description:
      'Return honest configured/not_configured flags for AI, Maps, DigiLocker, BHASHINI.',
  },
  {
    method: 'POST',
    path: '/api/v1/integrations/ai/query',
    authRequired: true,
    description: 'Authorized proxy to configured HTTPS AI provider.',
  },
  {
    method: 'GET',
    path: '/api/v1/integrations/maps/search',
    authRequired: false,
    description: 'Authorized Maps API search with direct Google Maps HTTPS fallback.',
  },
  {
    method: 'POST',
    path: '/api/v1/integrations/digilocker/auth-url',
    authRequired: true,
    description: 'Generate authorized DigiLocker OAuth2 redirect URL when partner keys exist.',
  },
  {
    method: 'POST',
    path: '/api/v1/integrations/bhashini/translate',
    authRequired: false,
    description: 'Authorized BHASHINI EN/TA/HI pipeline proxy when configured.',
  },
];

export const ALL_API_ROUTES_COUNT = PUBLIC_AND_USER_ROUTE_SPECS.length + ADMIN_ROUTE_SPECS.length;

export { ADMIN_ROUTE_SPECS };
