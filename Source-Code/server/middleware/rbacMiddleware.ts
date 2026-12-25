import { AdminPermission, AdminRole, hasRolePermission } from '../config/adminRoles';

export interface AuthContext {
  userId: string;
  role: AdminRole;
  issuedAtIso: string;
}

export interface MiddlewareDecision {
  allowed: boolean;
  status: 200 | 401 | 403;
  reason: string;
}

/**
 * Framework-agnostic RBAC guard for Express/Fastify admin routes.
 * Production deployments must verify signed JWT tokens using a server-side secret
 * loaded from environment variables (never hardcoded in source code).
 */
export function evaluateAdminAccess(
  authHeader: string | undefined,
  context: AuthContext | null,
  requiredPermission: AdminPermission,
): MiddlewareDecision {
  if (!authHeader || !authHeader.startsWith('Bearer ') || authHeader.length <= 7 || !context) {
    return {
      allowed: false,
      status: 401,
      reason: 'Missing or invalid Bearer authentication token.',
    };
  }

  if (!hasRolePermission(context.role, requiredPermission)) {
    return {
      allowed: false,
      status: 403,
      reason: `Role "${context.role}" lacks required permission "${requiredPermission}".`,
    };
  }

  return {
    allowed: true,
    status: 200,
    reason: 'Authorized.',
  };
}
