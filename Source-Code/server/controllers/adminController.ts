import { AdminPermission, AdminRole, hasRolePermission } from '../config/adminRoles';

export interface AdminControllerContext {
  userId: string;
  role: AdminRole;
}

export interface AdminControllerResponse<T = unknown> {
  status: number;
  body: {
    ok: boolean;
    data?: T;
    error?: string;
  };
}

export function authorizeControllerAction(
  ctx: AdminControllerContext | null,
  permission: AdminPermission,
): AdminControllerResponse | null {
  if (!ctx) {
    return { status: 401, body: { ok: false, error: 'Authentication required.' } };
  }
  if (!hasRolePermission(ctx.role, permission)) {
    return {
      status: 403,
      body: { ok: false, error: `Forbidden: missing permission "${permission}".` },
    };
  }
  return null;
}
