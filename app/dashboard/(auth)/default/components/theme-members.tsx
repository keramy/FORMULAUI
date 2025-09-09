"use client";

import React from "react";

import { Users, Briefcase } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/contexts/user-context";

const activeMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    avatar: `https://bundui-images.netlify.app/avatars/01.png`,
    job_title: "Project Manager",
    activeProjects: 3,
    projectNames: ["Highway 101 Extension", "Downtown Mall Plaza", "Office Tower Complex"]
  },
  {
    id: 2,
    name: "Mike Chen",
    email: "mike.chen@company.com",
    avatar: `https://bundui-images.netlify.app/avatars/02.png`,
    job_title: "Site Supervisor",
    activeProjects: 2,
    projectNames: ["Highway 101 Extension", "Downtown Mall Plaza"]
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.rodriguez@company.com",
    avatar: `https://bundui-images.netlify.app/avatars/03.png`,
    job_title: "Construction Manager",
    activeProjects: 3,
    projectNames: ["Downtown Mall Plaza", "Office Tower Complex", "Warehouse Renovation"]
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@company.com",
    avatar: `https://bundui-images.netlify.app/avatars/04.png`,
    job_title: "Civil Engineer",
    activeProjects: 1,
    projectNames: ["Highway 101 Extension"]
  }
];

export function TeamMembersCard() {
  const { currentUser } = useUser();
  const isClient = currentUser.role === 'client';
  
  // Filter team members based on user role
  const filteredMembers = React.useMemo(() => {
    if (isClient) {
      // For clients, only show team members working on their assigned projects
      const clientProjectNames = currentUser.projects.map(p => p.name);
      return activeMembers.filter(member => 
        member.projectNames.some(projectName => clientProjectNames.includes(projectName))
      );
    }
    return activeMembers;
  }, [isClient, currentUser.projects]);

  const totalActiveMembers = filteredMembers.length;
  const totalActiveProjects = isClient 
    ? currentUser.projects.length 
    : new Set(activeMembers.flatMap(member => member.projectNames)).size;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Active Team Members
        </CardTitle>
        <CardDescription>
          {totalActiveMembers} members working on {totalActiveProjects} active projects
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {filteredMembers.map((member, key) => (
          <div key={key} className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-4">
              <Avatar>
                <AvatarImage src={member.avatar} />
                <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm leading-none font-medium">{member.name}</p>
                <p className="text-muted-foreground text-sm">{member.job_title}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <Briefcase className="h-3 w-3" />
                {member.activeProjects}
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
