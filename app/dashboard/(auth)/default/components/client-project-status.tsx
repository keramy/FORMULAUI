"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FolderOpen, Calendar, Users, CheckCircle } from "lucide-react";
import { useUser } from "@/contexts/user-context";

export function ClientProjectStatus() {
  const { currentUser, currentProject } = useUser();
  
  if (!currentProject) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            Project Status
          </CardTitle>
          <CardDescription>No project selected</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">Please select a project to view status</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const statusColor = {
    active: "bg-green-100 text-green-800",
    "on-hold": "bg-yellow-100 text-yellow-800", 
    completed: "bg-blue-100 text-blue-800"
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FolderOpen className="h-5 w-5" />
          Project Status
        </CardTitle>
        <CardDescription>{currentProject.name}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Status</span>
          <Badge className={statusColor[currentProject.status] + " capitalize"}>
            {currentProject.status.replace('-', ' ')}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">{currentProject.progress}%</span>
          </div>
          <Progress value={currentProject.progress} className="h-2" />
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Timeline</p>
              <p className="text-sm font-medium">On Track</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Team</p>
              <p className="text-sm font-medium">12 Members</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 pt-2">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <p className="text-sm text-muted-foreground">Latest milestone completed on schedule</p>
        </div>
      </CardContent>
    </Card>
  );
}