"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/contexts/user-context";
import { CheckCircle2, Clock, AlertTriangle, Calendar } from "lucide-react";

type ProjectPhase = {
  id: string;
  name: string;
  description: string;
  status: 'completed' | 'in-progress' | 'pending' | 'on-hold';
  progress: number;
  startDate: string;
  endDate: string;
  assignee: string;
};

// Mock project phases data based on project type
const projectPhasesData: Record<string, ProjectPhase[]> = {
  '1': [ // Highway 101 Extension
    {
      id: '1',
      name: 'Site Preparation',
      description: 'Land clearing, excavation, and utility relocation',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-15',
      endDate: '2024-02-28',
      assignee: 'John Smith'
    },
    {
      id: '2',
      name: 'Foundation Work',
      description: 'Concrete pouring, drainage systems',
      status: 'completed',
      progress: 100,
      startDate: '2024-03-01',
      endDate: '2024-04-15',
      assignee: 'Sarah Johnson'
    },
    {
      id: '3',
      name: 'Road Construction',
      description: 'Asphalt laying, lane marking, signage',
      status: 'in-progress',
      progress: 65,
      startDate: '2024-04-16',
      endDate: '2024-06-30',
      assignee: 'Mike Chen'
    },
    {
      id: '4',
      name: 'Final Inspection',
      description: 'Safety inspection, quality control, handover',
      status: 'pending',
      progress: 0,
      startDate: '2024-07-01',
      endDate: '2024-07-15',
      assignee: 'Emily Davis'
    }
  ],
  '2': [ // Downtown Mall Plaza
    {
      id: '1',
      name: 'Design Phase',
      description: 'Architectural plans, permits, approvals',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-10',
      endDate: '2024-02-20',
      assignee: 'Lisa Wang'
    },
    {
      id: '2',
      name: 'Foundation',
      description: 'Excavation, concrete work, utilities',
      status: 'in-progress',
      progress: 30,
      startDate: '2024-02-21',
      endDate: '2024-05-15',
      assignee: 'Tom Wilson'
    },
    {
      id: '3',
      name: 'Structure',
      description: 'Steel frame, walls, roofing',
      status: 'pending',
      progress: 0,
      startDate: '2024-05-16',
      endDate: '2024-08-30',
      assignee: 'Alex Rodriguez'
    },
    {
      id: '4',
      name: 'Interior Fit-out',
      description: 'Flooring, fixtures, store setup',
      status: 'pending',
      progress: 0,
      startDate: '2024-09-01',
      endDate: '2024-11-15',
      assignee: 'Rachel Green'
    }
  ],
  '3': [ // Office Tower Complex
    {
      id: '1',
      name: 'Planning & Permits',
      description: 'Zoning approvals, environmental assessment',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      assignee: 'David Kim'
    },
    {
      id: '2',
      name: 'Site Preparation',
      description: 'Demolition, excavation, site work',
      status: 'in-progress',
      progress: 15,
      startDate: '2024-02-01',
      endDate: '2024-03-31',
      assignee: 'Maria Garcia'
    },
    {
      id: '3',
      name: 'Foundation & Structure',
      description: 'Deep foundation, tower construction',
      status: 'pending',
      progress: 0,
      startDate: '2024-04-01',
      endDate: '2024-12-31',
      assignee: 'James Brown'
    },
    {
      id: '4',
      name: 'MEP & Finishes',
      description: 'Mechanical, electrical, plumbing, interiors',
      status: 'pending',
      progress: 0,
      startDate: '2025-01-01',
      endDate: '2025-06-30',
      assignee: 'Anna Lee'
    }
  ]
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-green-600" />;
    case 'in-progress':
      return <Clock className="h-4 w-4 text-blue-600" />;
    case 'on-hold':
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    default:
      return <Calendar className="h-4 w-4 text-gray-400" />;
  }
};

const getStatusBadge = (status: string) => {
  const variants = {
    'completed': 'secondary',
    'in-progress': 'default',
    'pending': 'outline',
    'on-hold': 'destructive'
  } as const;
  
  return (
    <Badge variant={variants[status as keyof typeof variants] || 'outline'}>
      {status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
    </Badge>
  );
};

export function ProjectPhases() {
  const { currentProject } = useUser();

  if (!currentProject) return null;

  const phases = projectPhasesData[currentProject.id] || projectPhasesData['1'];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Phases</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {phases.map((phase) => (
            <div key={phase.id} className="border border-border rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(phase.status)}
                  <div>
                    <h4 className="text-sm font-medium">{phase.name}</h4>
                    <p className="text-xs text-muted-foreground">{phase.description}</p>
                  </div>
                </div>
                {getStatusBadge(phase.status)}
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Progress</span>
                  <span className="text-xs font-medium">{phase.progress}%</span>
                </div>
                <Progress value={phase.progress} className="h-1.5" />
              </div>
              
              <div className="flex justify-between text-xs text-muted-foreground">
                <span><span className="font-medium">{phase.assignee}</span></span>
                <span>{phase.startDate.slice(5)} - {phase.endDate.slice(5)}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}