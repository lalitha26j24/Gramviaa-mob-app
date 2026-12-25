import { AdminRole } from '../config/adminRoles';

export interface AuthTokenClaims {
  sub: string;
  role: AdminRole;
  displayName: string;
  iat: number; // epoch seconds
  exp: number; // epoch seconds
  iss: string;
}

const VALID_ROLES: readonly AdminRole[] = ['citizen', 'editor', 'verifier', 'admin'];
export const TOKEN_ISSUER = 'gramvia-api';

export function createAuthClaims(input: {
  userId: string;
  role: AdminRole;
  displayName: string;
  ttlSeconds?: number;
  nowEpochSeconds?: number;
}): AuthTokenClaims {
  const now = input.nowEpochSeconds ?? Math.floor(Date.now() / 1000);
  const ttl = Math.max(60, input.ttlSeconds ?? 60 * 60 * 24 * 7);
  return {
    sub: input.userId.trim(),
    role: input.role,
    displayName: input.displayName.trim(),
    iat: now,
    exp: now + ttl,
    iss: TOKEN_ISSUER,
  };
}

export interface ClaimsVerificationResult {
  valid: boolean;
  claims?: AuthTokenClaims;
  error?: string;
}

export function verifyAuthClaims(
  claims: Partial<AuthTokenClaims> | null | undefined,
  nowEpochSeconds: number = Math.floor(Date.now() / 1000),
): ClaimsVerificationResult {
  if (!claims || typeof claims.sub !== 'string' || !claims.sub.trim()) {
    return { valid: false, error: 'Missing subject claim.' };
  }
  if (!claims.role || !VALID_ROLES.includes(claims.role)) {
    return { valid: false, error: 'Invalid role claim.' };
  }
  if (claims.iss !== TOKEN_ISSUER) {
    return { valid: false, error: 'Unexpected token issuer.' };
  }
  if (typeof claims.exp !== 'number' || claims.exp <= nowEpochSeconds) {
    return { valid: false, error: 'Token has expired.' };
  }
  if (typeof claims.iat !== 'number' || claims.iat > nowEpochSeconds + 60) {
    return { valid: false, error: 'Token issued-at timestamp is invalid.' };
  }

  return {
    valid: true,
    claims: {
      sub: claims.sub,
      role: claims.role,
      displayName: typeof claims.displayName === 'string' ? claims.displayName : 'User',
      iat: claims.iat,
      exp: claims.exp,
      iss: claims.iss,
    },
  };
}
