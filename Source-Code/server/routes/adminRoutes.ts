import { AdminPermission } from '../config/adminRoles';

export interface AdminRouteSpec {
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  permission: AdminPermission;
  description: string;
}

/**
 * Declarative REST API route contract for the Gramvia Admin Backend.
 * Express mounts these routes behind JWT verification + evaluateAdminAccess().
 */
export const ADMIN_ROUTE_SPECS: readonly AdminRouteSpec[] = [
  {
    method: 'GET',
    path: '/api/v1/admin/guides',
    permission: 'guides:read',
    description: 'List Panchayat and citizen service guides.',
  },
  {
    method: 'POST',
    path: '/api/v1/admin/guides',
    permission: 'guides:write',
    description: 'Create or stage a guide draft for verification.',
  },
  {
    method: 'GET',
    path: '/api/v1/admin/schemes',
    permission: 'schemes:read',
    description: 'List Central and Tamil Nadu scheme records.',
  },
  {
    method: 'POST',
    path: '/api/v1/admin/schemes',
    permission: 'schemes:write',
    description: 'Create or update a scheme draft with official HTTPS source.',
  },
  {
    method: 'POST',
    path: '/api/v1/admin/announcements',
    permission: 'announcements:write',
    description: 'Publish or update a verified citizen announcement.',
  },
  {
    method: 'PATCH',
    path: '/api/v1/admin/complaints/:id/triage',
    permission: 'complaints:triage',
    description: 'Update internal triage note or portal referral status.',
  },
  {
    method: 'PATCH',
    path: '/api/v1/admin/translations',
    permission: 'translations:write',
    description: 'Save English, Tamil, or Hindi UI string overrides.',
  },
  {
    method: 'POST',
    path: '/api/v1/admin/verification/:guideId',
    permission: 'verification:approve',
    description: 'Record content freshness verification sign-off.',
  },
  {
    method: 'PATCH',
    path: '/api/v1/admin/feedback/:id',
    permission: 'feedback:triage',
    description: 'Mark citizen feedback as reviewed or resolved.',
  },
  {
    method: 'GET',
    path: '/api/v1/admin/analytics/summary',
    permission: 'analytics:read',
    description: 'Return aggregate non-PII civic content and triage counts.',
  },
];
