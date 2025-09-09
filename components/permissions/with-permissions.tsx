"use client";

import React from 'react';
import { usePermissions } from '@/hooks/use-permissions';
// Simple string-based permissions
import { Lock } from 'lucide-react';

// Higher-order component for route protection
export function withPermissions<T extends object>(
  Component: React.ComponentType<T>,
  requiredPermissions: string[]
) {
  return function ProtectedComponent(props: T) {
    const { hasPermission } = usePermissions();
    
    const hasAnyPermission = requiredPermissions.some(permission => hasPermission(permission));
    
    if (!hasAnyPermission) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Lock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Access Denied
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              You don&apos;t have permission to view this page.
            </p>
          </div>
        </div>
      );
    }
    
    return <Component {...props} />;
  };
}