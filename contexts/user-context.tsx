"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'technical_manager' | 'company_manager' | 'project_manager' | 'client';

export type Project = {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
};

export type User = {
  role: UserRole;
  name: string;
  email: string;
  projects: Project[];
};

interface UserContextType {
  currentUser: User;
  setCurrentRole: (role: UserRole) => void;
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
}

const mockProjects: Project[] = [
  { id: '1', name: 'Highway 101 Extension', status: 'active', progress: 65 },
  { id: '2', name: 'Downtown Mall Plaza', status: 'active', progress: 30 },
  { id: '3', name: 'Office Tower Complex', status: 'on-hold', progress: 15 }
];

const mockUsers: Record<UserRole, User> = {
  admin: {
    role: 'admin',
    name: 'System Admin',
    email: 'admin@construction.com',
    projects: mockProjects // Admin sees all projects
  },
  technical_manager: {
    role: 'technical_manager',
    name: 'Tech Manager',
    email: 'tech@construction.com',
    projects: mockProjects // Tech manager sees all projects
  },
  company_manager: {
    role: 'company_manager',
    name: 'Company Manager',
    email: 'manager@construction.com',
    projects: mockProjects // Company manager sees all projects
  },
  project_manager: {
    role: 'project_manager',
    name: 'John Doe',
    email: 'john.doe@construction.com',
    projects: [mockProjects[0], mockProjects[1]] // Project manager sees assigned projects
  },
  client: {
    role: 'client',
    name: 'Client Representative',
    email: 'client@clientcompany.com',
    projects: [mockProjects[0]] // Client sees only their project
  }
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>('project_manager');
  const [currentProject, setCurrentProject] = useState<Project | null>(mockProjects[0]);

  const currentUser = mockUsers[currentRole];

  const setCurrentRoleAndProject = (role: UserRole) => {
    console.log('setCurrentRoleAndProject called with:', role);
    setCurrentRole(role);
    // Set default project based on role
    const newUser = mockUsers[role];
    if (newUser.projects.length > 0) {
      setCurrentProject(newUser.projects[0]);
    } else {
      setCurrentProject(null);
    }
    console.log('Role changed to:', role, 'Projects:', newUser.projects.length);
  };

  return (
    <UserContext.Provider value={{
      currentUser,
      setCurrentRole: setCurrentRoleAndProject,
      currentProject,
      setCurrentProject,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

// Helper functions for role checking
export function hasAccess(requiredRoles: UserRole[] | undefined, userRole: UserRole): boolean {
  if (!requiredRoles) return true;
  return requiredRoles.includes(userRole);
}

export function shouldShowItem(requiresProject: boolean | undefined, hasProjectSelected: boolean): boolean {
  if (!requiresProject) return true;
  return hasProjectSelected;
}

export function canViewPrices(userRole: UserRole): boolean {
  return ['admin', 'technical_manager', 'company_manager', 'project_manager'].includes(userRole);
}

export function canViewSubcontractors(userRole: UserRole): boolean {
  return ['admin', 'technical_manager', 'company_manager', 'project_manager'].includes(userRole);
}