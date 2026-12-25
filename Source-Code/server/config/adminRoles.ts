export type AdminRole = 'citizen' | 'editor' | 'verifier' | 'admin';

export type AdminPermission =
  | 'guides:read'
  | 'guides:write'
  | 'schemes:read'
  | 'schemes:write'
  | 'announcements:write'
  | 'complaints:triage'
  | 'translations:write'
  | 'verification:approve'
  | 'feedback:triage'
  | 'analytics:read';

export const ROLE_PERMISSIONS: Record<AdminRole, readonly AdminPermission[]> = {
  citizen: [],
  editor: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'translations:write',
    'analytics:read',
  ],
  verifier: ['guides:read', 'schemes:read', 'verification:approve', 'analytics:read'],
  admin: [
    'guides:read',
    'guides:write',
    'schemes:read',
    'schemes:write',
    'announcements:write',
    'complaints:triage',
    'translations:write',
    'verification:approve',
    'feedback:triage',
    'analytics:read',
  ],
};

export function hasRolePermission(role: AdminRole, permission: AdminPermission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}
