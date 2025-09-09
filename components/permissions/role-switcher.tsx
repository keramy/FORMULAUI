"use client";

import React from 'react';
import { useUser, type UserRole } from '@/contexts/user-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Shield, 
  ChevronDown
} from "lucide-react";

const ROLE_DISPLAY_NAMES: Record<UserRole, string> = {
  admin: 'Admin',
  technical_manager: 'Technical Manager', 
  company_manager: 'Company Manager',
  project_manager: 'Project Manager',
  client: 'Client'
};

export function RoleSwitcher() {
  const { currentUser, setCurrentRole } = useUser();

  const availableRoles: UserRole[] = [
    'admin',
    'technical_manager',
    'company_manager', 
    'project_manager',
    'client'
  ];

  return (
    <div className="flex items-center gap-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="h-auto p-2">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src="" />
                <AvatarFallback className="text-xs">
                  {currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="text-left">
                <div className="text-sm font-medium">{currentUser.name}</div>
                <div className="text-xs text-muted-foreground">{ROLE_DISPLAY_NAMES[currentUser.role]}</div>
              </div>
              <ChevronDown className="h-4 w-4" />
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Switch Role (Demo)</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {availableRoles.map((role) => (
            <DropdownMenuItem
              key={role}
              onClick={() => {
                console.log('Role switcher clicked:', role, 'current role:', currentUser.role);
                setCurrentRole(role);
              }}
              className={role === currentUser.role ? "bg-muted" : ""}
            >
              <User className="mr-2 h-4 w-4" />
              <span>{ROLE_DISPLAY_NAMES[role]}</span>
              {role === currentUser.role && (
                <Badge className="ml-auto" variant="secondary">Current</Badge>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Role summary badge */}
      <Badge variant="outline" className="flex items-center gap-1">
        <Shield className="h-3 w-3" />
        {ROLE_DISPLAY_NAMES[currentUser.role]}
      </Badge>
    </div>
  );
}

