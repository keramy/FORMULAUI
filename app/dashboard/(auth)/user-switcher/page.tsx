"use client";

import React from "react";
import { UserSwitcher } from "@/components/user-switcher";
import { useUser, UserRole } from "@/contexts/user-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, TestTube, Eye, EyeOff, DollarSign } from "lucide-react";
import Link from "next/link";

const testScenarios = [
  {
    title: "Price Visibility Test",
    description: "Test how pricing information is shown/hidden based on user role",
    icon: DollarSign,
    steps: [
      { role: "project_manager", action: "Go to Project Scope", result: "See all prices, costs, and profit margins" },
      { role: "client", action: "Go to Project Scope", result: "Prices hidden, see only scope and progress" }
    ],
    link: "/dashboard/project-scope"
  },
  {
    title: "Navigation Access Test",
    description: "Test how sidebar navigation changes based on user permissions",
    icon: Eye,
    steps: [
      { role: "admin", action: "Check sidebar", result: "See all sections including Financial" },
      { role: "client", action: "Check sidebar", result: "Limited menu, no Financial section" }
    ]
  },
  {
    title: "Cross-Project Access Test", 
    description: "Test multi-project task views for managers",
    icon: TestTube,
    steps: [
      { role: "project_manager", action: "Go to All My Tasks", result: "See tasks across multiple projects" },
      { role: "client", action: "Check navigation", result: "No 'All My Tasks' menu item" }
    ],
    link: "/dashboard/cross-project-tasks"
  }
];

export default function UserSwitcherPage() {
  const { currentUser, setCurrentRole } = useUser();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold">User Role Testing</h1>
        <p className="text-muted-foreground">
          Switch between different user roles to test the permission system and price visibility controls
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Switcher */}
        <div>
          <UserSwitcher 
            currentRole={currentUser.role}
            onRoleChange={setCurrentRole}
          />
        </div>

        {/* Current User Info */}
        <Card>
          <CardHeader>
            <CardTitle>Current User Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Name</label>
                <div className="font-semibold">{currentUser.name}</div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <div className="text-sm">{currentUser.email}</div>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-600">Role</label>
              <div>
                <Badge className="mt-1">
                  {currentUser.role.replace('_', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Accessible Projects</label>
              <div className="space-y-2 mt-1">
                {currentUser.projects.map(project => (
                  <div key={project.id} className="flex items-center justify-between text-sm">
                    <span>{project.name}</span>
                    <Badge variant="outline">{project.progress}%</Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Test Scenarios */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Test Scenarios</h2>
        <p className="text-muted-foreground">
          Try these scenarios to see how the role-based system works:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testScenarios.map((scenario, index) => {
            const Icon = scenario.icon;
            return (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Icon className="h-5 w-5" />
                    {scenario.title}
                  </CardTitle>
                  <CardDescription>
                    {scenario.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {scenario.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="border-l-2 border-gray-200 pl-3">
                        <div className="text-sm">
                          <Badge variant="outline" className="mb-1">
                            {step.role.replace('_', ' ')}
                          </Badge>
                          <div className="font-medium">{step.action}</div>
                          <div className="text-muted-foreground">{step.result}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {scenario.link && (
                    <Button asChild className="w-full" variant="outline">
                      <Link href={scenario.link}>
                        Test This Scenario
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Test Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800">Quick Testing Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm text-blue-700">
            <div className="font-semibold mb-2">Step-by-Step Testing:</div>
            <ol className="list-decimal list-inside space-y-1">
              <li>Start as <Badge variant="outline">project_manager</Badge> - notice full sidebar and pricing access</li>
              <li>Switch to <Badge variant="outline">client</Badge> - sidebar shrinks, Financial section disappears</li>
              <li>Visit <strong>Project Scope</strong> page - notice price columns are hidden for clients</li>
              <li>Switch back to <Badge variant="outline">project_manager</Badge> - prices reappear</li>
              <li>Try <Badge variant="outline">admin</Badge> role - access to everything including company overview</li>
            </ol>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}