"use client";

import React from 'react';
import { usePermissions } from '@/hooks/use-permissions';
// Simple string-based permissions

// Re-export the withPermissions HOC for convenience
export { withPermissions } from './with-permissions';

interface PermissionGateProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  // One of these must be provided
  permission?: string;
  permissions?: string[];
  requireAll?: boolean; // If true, user must have ALL permissions. If false, user needs ANY permission.
  feature?: string;
  action?: string;
  route?: string;
  // Custom permission check function
  customCheck?: (permissionHooks: ReturnType<typeof usePermissions>) => boolean;
}

export function PermissionGate({
  children,
  fallback = null,
  permission,
  permissions,
  requireAll = false,
  feature,
  action,
  route,
  customCheck
}: PermissionGateProps) {
  const permissionHooks = usePermissions();

  const hasAccess = React.useMemo(() => {
    // Custom permission check takes precedence
    if (customCheck) {
      return customCheck(permissionHooks);
    }

    // Route-based check
    if (route) {
      return permissionHooks.canAccessRoute(route);
    }

    // Feature-action based check
    if (feature && action) {
      return permissionHooks.canPerformAction(feature, action);
    }

    // Single permission check
    if (permission) {
      return permissionHooks.hasPermission(permission);
    }

    // Multiple permissions check
    if (permissions && permissions.length > 0) {
      return requireAll
        ? permissions.every(perm => permissionHooks.hasPermission(perm))
        : permissions.some(perm => permissionHooks.hasPermission(perm));
    }

    // Default to allowing access if no constraints specified
    return true;
  }, [
    customCheck,
    route,
    feature,
    action,
    permission,
    permissions,
    requireAll,
    permissionHooks
  ]);

  return hasAccess ? <>{children}</> : <>{fallback}</>;
}

// Convenience components for common use cases
export function ViewPermissionGate({ 
  children, 
  fallback, 
  permissions 
}: { 
  children: React.ReactNode; 
  fallback?: React.ReactNode;
  permissions: string[];
}) {
  return (
    <PermissionGate permissions={permissions} fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

export function ActionPermissionGate({ 
  children, 
  fallback, 
  feature, 
  action 
}: { 
  children: React.ReactNode; 
  fallback?: React.ReactNode;
  feature: string;
  action: string;
}) {
  return (
    <PermissionGate feature={feature} action={action} fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

export function RoutePermissionGate({ 
  children, 
  fallback, 
  route 
}: { 
  children: React.ReactNode; 
  fallback?: React.ReactNode;
  route: string;
}) {
  return (
    <PermissionGate route={route} fallback={fallback}>
      {children}
    </PermissionGate>
  );
}

// Admin-only component
export function AdminOnly({ children, fallback }: { children: React.ReactNode; fallback?: React.ReactNode }) {
  return (
    <PermissionGate
      customCheck={(hooks) => hooks.role === 'admin'}
      fallback={fallback}
    >
      {children}
    </PermissionGate>
  );
}

// Role-based component
export function RoleGate({ 
  children, 
  allowedRoles, 
  fallback 
}: { 
  children: React.ReactNode; 
  allowedRoles: string[];
  fallback?: React.ReactNode;
}) {
  return (
    <PermissionGate
      customCheck={(hooks) => hooks.role ? allowedRoles.includes(hooks.role) : false}
      fallback={fallback}
    >
      {children}
    </PermissionGate>
  );
}