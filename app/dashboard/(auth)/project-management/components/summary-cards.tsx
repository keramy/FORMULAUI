import { Briefcase, DollarSign, TrendingUp, Users } from "lucide-react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { useUser } from "@/contexts/user-context";
import { Badge } from "@/components/ui/badge";

export function SummaryCards() {
  const { currentProject } = useUser();

  if (!currentProject) return null;

  // Calculate project budget based on project type (mock data)
  const projectBudgets: Record<string, { budget: string; spent: string; percentage: number; team: number }> = {
    '1': { budget: '$2.5M', spent: '$1.6M', percentage: 65, team: 12 }, // Highway 101 Extension
    '2': { budget: '$1.8M', spent: '$540K', percentage: 30, team: 8 },   // Downtown Mall Plaza  
    '3': { budget: '$3.2M', spent: '$480K', percentage: 15, team: 6 }    // Office Tower Complex
  };

  const projectData = projectBudgets[currentProject.id] || projectBudgets['1'];

  return (
    <div className="*:data-[slot=card]:from-primary/10 grid gap-4 *:data-[slot=card]:bg-gradient-to-t md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader>
          <CardTitle>Project Budget</CardTitle>
          <CardDescription>
            <span className="text-blue-600">{projectData.spent} </span>of {projectData.budget} spent
          </CardDescription>
          <CardAction>
            <DollarSign className="text-muted-foreground/50 size-4 lg:size-6" />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="font-display text-2xl lg:text-3xl">{projectData.budget}</div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Progress</CardTitle>
          <CardDescription>
            <Badge variant={currentProject.status === 'active' ? 'default' : currentProject.status === 'completed' ? 'secondary' : 'outline'}>
              {currentProject.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Badge>
          </CardDescription>
          <CardAction>
            <TrendingUp className="text-muted-foreground/50 size-4 lg:size-6" />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="font-display text-2xl lg:text-3xl">{currentProject.progress}%</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>
            <span className="text-green-600">+2 </span>this week
          </CardDescription>
          <CardAction>
            <Users className="text-muted-foreground/50 size-4 lg:size-6" />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="font-display text-2xl lg:text-3xl">{projectData.team}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Budget Usage</CardTitle>
          <CardDescription>
            <span className={projectData.percentage > 70 ? "text-red-600" : "text-green-600"}>
              {projectData.percentage}% 
            </span> utilized
          </CardDescription>
          <CardAction>
            <Briefcase className="text-muted-foreground/50 size-4 lg:size-6" />
          </CardAction>
        </CardHeader>
        <CardContent>
          <div className="font-display text-2xl lg:text-3xl">{projectData.spent}</div>
        </CardContent>
      </Card>
    </div>
  );
}
