"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Shield, Building, Settings, Eye } from "lucide-react";

type UserRole = 'admin' | 'technical_manager' | 'company_manager' | 'project_manager' | 'client';

interface User {
  role: UserRole;
  name: string;
  email: string;
}

const mockUsers: Record<UserRole, User> = {
  admin: {
    role: 'admin',
    name: 'System Admin',
    email: 'admin@construction.com'
  },
  technical_manager: {
    role: 'technical_manager',
    name: 'Tech Manager',
    email: 'tech@construction.com'
  },
  company_manager: {
    role: 'company_manager',
    name: 'Company Manager',
    email: 'manager@construction.com'
  },
  project_manager: {
    role: 'project_manager',
    name: 'Project Manager',
    email: 'pm@construction.com'
  },
  client: {
    role: 'client',
    name: 'Client User',
    email: 'client@clientcompany.com'
  }
};

const roleDescriptions = {
  admin: "Full system access - Can see and edit everything",
  technical_manager: "All access including pricing - Can edit/delete prices",
  company_manager: "Company-wide view - Can see all projects and operations",
  project_manager: "Project management - Can manage assigned projects and see prices",
  client: "Limited view - Can see project progress but NO pricing information"
};

const roleIcons = {
  admin: Settings,
  technical_manager: Shield,
  company_manager: Building,
  project_manager: User,
  client: Eye
};

const roleColors = {
  admin: "bg-red-100 text-red-800",
  technical_manager: "bg-purple-100 text-purple-800",
  company_manager: "bg-blue-100 text-blue-800",
  project_manager: "bg-green-100 text-green-800",
  client: "bg-orange-100 text-orange-800"
};

interface UserSwitcherProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function UserSwitcher({ currentRole, onRoleChange }: UserSwitcherProps) {
  const currentUser = mockUsers[currentRole];
  const RoleIcon = roleIcons[currentRole];

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          User Role Switcher
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current User Info */}
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <RoleIcon className="h-8 w-8 text-gray-600" />
          <div className="flex-1">
            <div className="font-semibold">{currentUser.name}</div>
            <div className="text-sm text-gray-600">{currentUser.email}</div>
            <Badge className={roleColors[currentRole]}>
              {currentRole.replace('_', ' ').toUpperCase()}
            </Badge>
          </div>
        </div>

        {/* Role Description */}
        <div className="text-sm text-gray-600 p-3 bg-blue-50 rounded-lg">
          {roleDescriptions[currentRole]}
        </div>

        {/* Role Selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Switch to different role:</label>
          <Select value={currentRole} onValueChange={onRoleChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(mockUsers).map(([role, user]) => {
                const Icon = roleIcons[role as UserRole];
                return (
                  <SelectItem key={role} value={role}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span>{user.name}</span>
                      <Badge className={roleColors[role as UserRole]} variant="secondary">
                        {role.replace('_', ' ')}
                      </Badge>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Instructions */}
        <div className="text-xs text-gray-500 p-3 border-l-4 border-blue-400 bg-blue-50">
          <strong>Test Instructions:</strong><br />
          1. Switch to &apos;client&apos; role and visit Project Scope page - prices will be hidden<br />
          2. Switch to &apos;project_manager&apos; - prices will be visible<br />
          3. Navigation menu will update based on role permissions
        </div>
      </CardContent>
    </Card>
  );
}