"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Filter, 
  Calendar, 
  Users, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  MapPin
} from "lucide-react";

// Mock user and tasks data
const mockUser = {
  role: 'project_manager',
  name: 'John Doe',
  managedProjects: ['1', '2', '3']
};

const crossProjectTasks = [
  {
    id: 1,
    title: "Foundation Inspection",
    description: "Complete final foundation inspection before concrete pour",
    project: { id: '1', name: 'Highway 101 Extension', color: 'bg-blue-100 text-blue-800' },
    assignee: "Mike Rodriguez",
    priority: "high",
    status: "in-progress",
    dueDate: "2024-01-15",
    estimatedHours: 4,
    completedHours: 2,
    category: "Quality Control"
  },
  {
    id: 2,
    title: "Material Delivery Coordination",
    description: "Coordinate steel beam delivery with crane operator schedule",
    project: { id: '2', name: 'Downtown Mall Plaza', color: 'bg-green-100 text-green-800' },
    assignee: "Sarah Johnson",
    priority: "high",
    status: "overdue",
    dueDate: "2024-01-12",
    estimatedHours: 2,
    completedHours: 0,
    category: "Logistics"
  },
  {
    id: 3,
    title: "Electrical Rough-in Review",
    description: "Review electrical rough-in work before drywall installation",
    project: { id: '1', name: 'Highway 101 Extension', color: 'bg-blue-100 text-blue-800' },
    assignee: "David Chen",
    priority: "medium",
    status: "pending",
    dueDate: "2024-01-18",
    estimatedHours: 3,
    completedHours: 0,
    category: "Quality Control"
  },
  {
    id: 4,
    title: "Safety Training Session",
    description: "Conduct weekly safety training for new crew members",
    project: { id: '3', name: 'Office Tower Complex', color: 'bg-purple-100 text-purple-800' },
    assignee: "Lisa Thompson",
    priority: "medium",
    status: "completed",
    dueDate: "2024-01-10",
    estimatedHours: 2,
    completedHours: 2,
    category: "Safety"
  },
  {
    id: 5,
    title: "Client Progress Meeting",
    description: "Weekly progress review meeting with client stakeholders",
    project: { id: '2', name: 'Downtown Mall Plaza', color: 'bg-green-100 text-green-800' },
    assignee: "John Doe",
    priority: "high",
    status: "scheduled",
    dueDate: "2024-01-16",
    estimatedHours: 1,
    completedHours: 0,
    category: "Management"
  },
  {
    id: 6,
    title: "Equipment Maintenance Check",
    description: "Monthly maintenance check on excavator and crane",
    project: { id: '1', name: 'Highway 101 Extension', color: 'bg-blue-100 text-blue-800' },
    assignee: "Tom Wilson",
    priority: "low",
    status: "pending",
    dueDate: "2024-01-20",
    estimatedHours: 4,
    completedHours: 0,
    category: "Maintenance"
  }
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle2 className="h-4 w-4 text-green-600" />;
    case 'in-progress':
      return <Clock className="h-4 w-4 text-blue-600" />;
    case 'overdue':
      return <AlertTriangle className="h-4 w-4 text-red-600" />;
    case 'scheduled':
      return <Calendar className="h-4 w-4 text-purple-600" />;
    default:
      return <Clock className="h-4 w-4 text-gray-400" />;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
    case 'in-progress':
      return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
    case 'overdue':
      return <Badge className="bg-red-100 text-red-800">Overdue</Badge>;
    case 'scheduled':
      return <Badge className="bg-purple-100 text-purple-800">Scheduled</Badge>;
    case 'pending':
      return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>;
    default:
      return <Badge>Unknown</Badge>;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

const isOverdue = (dueDate: string) => {
  return new Date(dueDate) < new Date() && !['completed'].includes(
    crossProjectTasks.find(task => task.dueDate === dueDate)?.status || ''
  );
};

export default function CrossProjectTasksPage() {
  const [selectedTab, setSelectedTab] = React.useState("all");
  
  const filterTasks = (filterType: string) => {
    switch (filterType) {
      case 'my-tasks':
        return crossProjectTasks.filter(task => task.assignee === mockUser.name);
      case 'overdue':
        return crossProjectTasks.filter(task => task.status === 'overdue');
      case 'high-priority':
        return crossProjectTasks.filter(task => task.priority === 'high');
      default:
        return crossProjectTasks;
    }
  };

  const taskCounts = {
    total: crossProjectTasks.length,
    myTasks: crossProjectTasks.filter(task => task.assignee === mockUser.name).length,
    overdue: crossProjectTasks.filter(task => task.status === 'overdue').length,
    highPriority: crossProjectTasks.filter(task => task.priority === 'high').length,
    completed: crossProjectTasks.filter(task => task.status === 'completed').length
  };

  const filteredTasks = filterTasks(selectedTab);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cross-Project Tasks</h1>
          <p className="text-muted-foreground">
            Manage tasks across all your assigned projects
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Calendar View
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{taskCounts.total}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">My Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{taskCounts.myTasks}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{taskCounts.overdue}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{taskCounts.highPriority}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{taskCounts.completed}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tasks Table with Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Task Overview</CardTitle>
          <CardDescription>
            Tasks across all managed projects with filtering options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Tasks ({taskCounts.total})</TabsTrigger>
              <TabsTrigger value="my-tasks">My Tasks ({taskCounts.myTasks})</TabsTrigger>
              <TabsTrigger value="overdue">Overdue ({taskCounts.overdue})</TabsTrigger>
              <TabsTrigger value="high-priority">High Priority ({taskCounts.highPriority})</TabsTrigger>
            </TabsList>
            
            <TabsContent value={selectedTab} className="mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead>Project</TableHead>
                    <TableHead>Assignee</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Progress</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium flex items-center gap-2">
                            {getStatusIcon(task.status)}
                            {task.title}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {task.description}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {task.category}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={task.project.color}>
                          <MapPin className="h-3 w-3 mr-1" />
                          {task.project.name}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                            {task.assignee.split(' ').map(n => n[0]).join('')}
                          </div>
                          {task.assignee}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(task.priority)}>
                          {task.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(task.status)}
                      </TableCell>
                      <TableCell className={isOverdue(task.dueDate) ? 'text-red-600 font-semibold' : ''}>
                        {formatDate(task.dueDate)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="text-sm">
                            {task.completedHours}/{task.estimatedHours}h
                          </div>
                          <div className="text-xs text-muted-foreground">
                            ({Math.round((task.completedHours / task.estimatedHours) * 100)}%)
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}