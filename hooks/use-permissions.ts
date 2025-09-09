"use client";

import { useUser, type UserRole, canViewPrices } from '@/contexts/user-context';

export function usePermissions() {
  const { currentUser } = useUser();
  
  // Simple role-based permission checks
  const hasPermission = (action: string): boolean => {
    switch (action) {
      case 'VIEW_FINANCIAL_DATA':
        return canViewPrices(currentUser.role);
      default:
        return false;
    }
  };

  const canPerformAction = (feature: string, action: string): boolean => {
    const rolePermissions = {
      admin: ['create', 'edit', 'delete', 'approve', 'manage'],
      technical_manager: ['create', 'edit', 'approve'], 
      company_manager: ['create', 'edit', 'approve'],
      project_manager: ['create', 'edit', 'approve'],
      client: ['view']
    };
    
    return rolePermissions[currentUser.role]?.includes(action) || false;
  };

  const canAccessRoute = (route: string): boolean => {
    // Simple route access based on role - all roles can access all routes for now
    return true;
  };

  return {
    currentUser,
    role: currentUser.role,
    hasPermission,
    canPerformAction,
    canAccessRoute,
  };
}

export type PermissionCheckResult = {
  hasPermission: boolean;
  reason?: string;
};

export function usePermissionChecker() {
  const permissions = usePermissions();
  return permissions;
}