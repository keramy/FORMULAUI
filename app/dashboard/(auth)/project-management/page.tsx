"use client";

import CalendarDateRangePicker from "@/components/custom-date-range-picker";
import { ExportButton } from "@/components/CardActionMenus";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  SummaryCards,
  Reminders,
  Reports
} from "@/app/dashboard/(auth)/project-management/components";
import { ProjectPhases } from "@/app/dashboard/(auth)/project-management/components/project-phases";
import { ProjectBudget } from "@/app/dashboard/(auth)/project-management/components/project-budget";
import { useUser } from "@/contexts/user-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { FileText, Users, Calendar, DollarSign } from "lucide-react";
import { useState } from "react";

export default function Page() {
  const { currentProject } = useUser();
  const [activeTab, setActiveTab] = useState("overview");

  // No project selected state
  if (!currentProject) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">No Project Selected</h2>
          <p className="text-muted-foreground">Please select a project from the sidebar to view project details.</p>
        </div>
      </div>
    );
  }

  // Mock project details based on project ID
  const projectDetails = {
    '1': { 
      manager: 'John Smith', 
      startDate: '2024-01-15', 
      endDate: '2024-07-15',
      client: 'State Transportation Dept.',
      location: 'Highway 101, California'
    },
    '2': { 
      manager: 'Sarah Johnson', 
      startDate: '2024-01-10', 
      endDate: '2024-11-15',
      client: 'Downtown Development Corp.',
      location: 'Downtown Plaza, City Center'
    },
    '3': { 
      manager: 'David Kim', 
      startDate: '2024-01-01', 
      endDate: '2025-06-30',
      client: 'Corporate Properties Inc.',
      location: 'Financial District, Tower Site'
    }
  };

  const details = projectDetails[currentProject.id as keyof typeof projectDetails] || projectDetails['1'];

  return (
    <>
      <div className="mb-4 flex flex-row items-center justify-between space-y-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{currentProject.name}</h1>
          <p className="text-muted-foreground">Project Dashboard</p>
        </div>
        <div className="flex items-center space-x-2">
          <CalendarDateRangePicker />
          <ExportButton />
        </div>
      </div>

      {/* Project Header Section */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Badge variant={currentProject.status === 'active' ? 'default' : 'outline'}>
                  {currentProject.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Progress</p>
                <Progress value={currentProject.progress} className="h-2" />
                <p className="text-sm text-muted-foreground">{currentProject.progress}% Complete</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Project Manager</span>
              </div>
              <p className="text-sm">{details.manager}</p>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Client</span>
              </div>
              <p className="text-sm text-muted-foreground">{details.client}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Timeline</span>
              </div>
              <p className="text-sm">Start: {details.startDate}</p>
              <p className="text-sm">End: {details.endDate}</p>
              <p className="text-sm text-muted-foreground">{details.location}</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">Quick Actions</p>
              <div className="flex flex-col space-y-2">
                <Button variant="outline" size="sm" className="justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  View Scope
                </Button>
                <Button variant="outline" size="sm" className="justify-start" onClick={() => setActiveTab("budget")}>
                  <DollarSign className="h-4 w-4 mr-2" />
                  View Budget
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="z-10">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="activities" disabled>
            Activities
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <SummaryCards />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ProjectPhases />
            <Reminders />
          </div>
        </TabsContent>
        <TabsContent value="budget">
          <ProjectBudget />
        </TabsContent>
        <TabsContent value="reports">
          <Reports />
        </TabsContent>
        <TabsContent value="activities">...</TabsContent>
      </Tabs>
    </>
  );
}
