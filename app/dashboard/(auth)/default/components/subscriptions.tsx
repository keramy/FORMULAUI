"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Clock, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { useUser } from "@/contexts/user-context";

const projectStatuses = [
  {
    status: "planning",
    label: "Planning",
    count: 3,
    color: "bg-blue-100 text-blue-800",
    icon: Clock
  },
  {
    status: "active", 
    label: "Active",
    count: 8,
    color: "bg-green-100 text-green-800",
    icon: CheckCircle
  },
  {
    status: "on_hold",
    label: "On Hold", 
    count: 2,
    color: "bg-yellow-100 text-yellow-800",
    icon: AlertTriangle
  },
  {
    status: "completed",
    label: "Completed",
    count: 15,
    color: "bg-gray-100 text-gray-800",
    icon: CheckCircle
  },
  {
    status: "cancelled",
    label: "Cancelled",
    count: 1,
    color: "bg-red-100 text-red-800", 
    icon: XCircle
  }
];

export function SubscriptionsCard() {
  const { currentUser } = useUser();
  const isClient = currentUser.role === 'client';

  // For clients, show their specific project data
  if (isClient) {
    const clientProject = currentUser.projects[0]; // Client has only one project
    if (!clientProject) {
      return (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5" />
              Your Project
            </CardTitle>
            <CardDescription>No project assigned</CardDescription>
          </CardHeader>
        </Card>
      );
    }

    const statusConfig = {
      active: { label: "Active", icon: CheckCircle, color: "bg-green-100 text-green-800" },
      "on-hold": { label: "On Hold", icon: AlertTriangle, color: "bg-yellow-100 text-yellow-800" },
      completed: { label: "Completed", icon: CheckCircle, color: "bg-blue-100 text-blue-800" }
    };

    const config = statusConfig[clientProject.status];
    const IconComponent = config.icon;

    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            Your Project
          </CardTitle>
          <CardDescription>{clientProject.name}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <IconComponent className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Status</span>
              </div>
              <Badge variant="secondary" className={config.color}>
                {config.label}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Progress</span>
              <div className="text-right">
                <div className="text-2xl font-bold">{clientProject.progress}%</div>
                <p className="text-xs text-muted-foreground">Complete</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // For non-client users, show company-wide data
  const totalActiveProjects = projectStatuses.reduce((sum, status) => sum + status.count, 0);
  const activeProjectsCount = projectStatuses.find(s => s.status === "active")?.count || 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Active Projects
        </CardTitle>
        <CardDescription>
          Total {totalActiveProjects} projects across all statuses
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="font-display text-3xl leading-6 mb-4">{activeProjectsCount}</div>
        <p className="text-muted-foreground mb-6 text-sm">Currently active projects</p>
        
        <div className="space-y-3">
          {projectStatuses.map((status) => {
            const IconComponent = status.icon;
            return (
              <div key={status.status} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconComponent className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{status.label}</span>
                </div>
                <Badge variant="secondary" className={status.color}>
                  {status.count}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
