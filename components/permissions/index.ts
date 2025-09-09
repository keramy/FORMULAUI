// Export all permission-related components and utilities
export * from './permission-gate';
export * from './with-permissions';
export * from './role-switcher';

// Export permission types and utilities
export type { PermissionCheckResult } from '@/hooks/use-permissions';
export { usePermissions, usePermissionChecker } from '@/hooks/use-permissions';