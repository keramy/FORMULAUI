"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useUser } from "@/contexts/user-context";
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Calendar,
  Users,
  Wrench,
  FileText,
  Clock
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

type BudgetData = {
  totalBudget: number;
  spentToDate: number;
  remaining: number;
  status: 'on-track' | 'at-risk' | 'over-budget';
  phases: PhaseBudget[];
  categories: CategoryBudget[];
  timeline: TimelineBudget[];
  changeOrders: ChangeOrder[];
};

type PhaseBundle = {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  remaining: number;
  status: string;
};

type CategoryBudget = {
  category: string;
  allocated: number;
  spent: number;
  icon: any;
};

type TimelineBudget = {
  month: string;
  planned: number;
  actual: number;
};

type ChangeOrder = {
  id: string;
  description: string;
  amount: number;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
};

const projectBudgetData: Record<string, BudgetData> = {
  '1': { // Highway 101 Extension
    totalBudget: 2500000,
    spentToDate: 1600000,
    remaining: 900000,
    status: 'on-track',
    phases: [
      { id: '1', name: 'Site Preparation', allocated: 400000, spent: 400000, remaining: 0, status: 'completed' },
      { id: '2', name: 'Foundation Work', allocated: 600000, spent: 600000, remaining: 0, status: 'completed' },
      { id: '3', name: 'Road Construction', allocated: 1200000, spent: 600000, remaining: 600000, status: 'in-progress' },
      { id: '4', name: 'Final Inspection', allocated: 300000, spent: 0, remaining: 300000, status: 'pending' }
    ],
    categories: [
      { category: 'Labor', allocated: 1000000, spent: 650000, icon: Users },
      { category: 'Materials', allocated: 800000, spent: 520000, icon: Wrench },
      { category: 'Equipment', allocated: 400000, spent: 250000, icon: Wrench },
      { category: 'Permits & Fees', allocated: 150000, spent: 130000, icon: FileText },
      { category: 'Contingency', allocated: 150000, spent: 50000, icon: AlertTriangle }
    ],
    timeline: [
      { month: 'Jan', planned: 200000, actual: 220000 },
      { month: 'Feb', planned: 350000, actual: 380000 },
      { month: 'Mar', planned: 500000, actual: 480000 },
      { month: 'Apr', planned: 650000, actual: 600000 },
      { month: 'May', planned: 800000, actual: 750000 },
      { month: 'Jun', planned: 950000, actual: 900000 }
    ],
    changeOrders: [
      { id: 'CO-001', description: 'Additional drainage work', amount: 25000, status: 'approved', date: '2024-03-15' },
      { id: 'CO-002', description: 'Traffic signal upgrade', amount: 35000, status: 'pending', date: '2024-04-20' }
    ]
  },
  '2': { // Downtown Mall Plaza
    totalBudget: 1800000,
    spentToDate: 540000,
    remaining: 1260000,
    status: 'on-track',
    phases: [
      { id: '1', name: 'Design Phase', allocated: 200000, spent: 200000, remaining: 0, status: 'completed' },
      { id: '2', name: 'Foundation', allocated: 600000, spent: 340000, remaining: 260000, status: 'in-progress' },
      { id: '3', name: 'Structure', allocated: 800000, spent: 0, remaining: 800000, status: 'pending' },
      { id: '4', name: 'Interior Fit-out', allocated: 200000, spent: 0, remaining: 200000, status: 'pending' }
    ],
    categories: [
      { category: 'Labor', allocated: 720000, spent: 216000, icon: Users },
      { category: 'Materials', allocated: 600000, spent: 180000, icon: Wrench },
      { category: 'Equipment', allocated: 300000, spent: 90000, icon: Wrench },
      { category: 'Permits & Fees', allocated: 100000, spent: 40000, icon: FileText },
      { category: 'Contingency', allocated: 80000, spent: 14000, icon: AlertTriangle }
    ],
    timeline: [
      { month: 'Jan', planned: 100000, actual: 120000 },
      { month: 'Feb', planned: 250000, actual: 280000 },
      { month: 'Mar', planned: 400000, actual: 420000 },
      { month: 'Apr', planned: 550000, actual: 540000 }
    ],
    changeOrders: [
      { id: 'CO-003', description: 'Enhanced HVAC system', amount: 45000, status: 'approved', date: '2024-02-10' }
    ]
  },
  '3': { // Office Tower Complex
    totalBudget: 3200000,
    spentToDate: 480000,
    remaining: 2720000,
    status: 'at-risk',
    phases: [
      { id: '1', name: 'Planning & Permits', allocated: 300000, spent: 300000, remaining: 0, status: 'completed' },
      { id: '2', name: 'Site Preparation', allocated: 500000, spent: 180000, remaining: 320000, status: 'in-progress' },
      { id: '3', name: 'Foundation & Structure', allocated: 1800000, spent: 0, remaining: 1800000, status: 'pending' },
      { id: '4', name: 'MEP & Finishes', allocated: 600000, spent: 0, remaining: 600000, status: 'pending' }
    ],
    categories: [
      { category: 'Labor', allocated: 1280000, spent: 192000, icon: Users },
      { category: 'Materials', allocated: 1000000, spent: 150000, icon: Wrench },
      { category: 'Equipment', allocated: 600000, spent: 90000, icon: Wrench },
      { category: 'Permits & Fees', allocated: 200000, spent: 40000, icon: FileText },
      { category: 'Contingency', allocated: 120000, spent: 8000, icon: AlertTriangle }
    ],
    timeline: [
      { month: 'Jan', planned: 150000, actual: 180000 },
      { month: 'Feb', planned: 300000, actual: 350000 },
      { month: 'Mar', planned: 450000, actual: 480000 }
    ],
    changeOrders: [
      { id: 'CO-004', description: 'Soil stabilization required', amount: 85000, status: 'pending', date: '2024-03-01' },
      { id: 'CO-005', description: 'Additional geotechnical work', amount: 25000, status: 'approved', date: '2024-02-15' }
    ]
  }
};

const getBudgetStatus = (status: string) => {
  switch (status) {
    case 'on-track':
      return <Badge variant="secondary" className="text-green-700 bg-green-100">On Track</Badge>;
    case 'at-risk':
      return <Badge variant="destructive" className="text-orange-700 bg-orange-100">At Risk</Badge>;
    case 'over-budget':
      return <Badge variant="destructive">Over Budget</Badge>;
    default:
      return <Badge variant="outline">Unknown</Badge>;
  }
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export function ProjectBudget() {
  const { currentProject } = useUser();

  if (!currentProject) return null;

  const budgetData = projectBudgetData[currentProject.id] || projectBudgetData['1'];
  const spentPercentage = (budgetData.spentToDate / budgetData.totalBudget) * 100;

  return (
    <div className="space-y-6">
      {/* Budget Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <DollarSign className="h-4 w-4 mr-2" />
              Total Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetData.totalBudget)}</div>
            <div className="flex items-center mt-2">
              {getBudgetStatus(budgetData.status)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingDown className="h-4 w-4 mr-2" />
              Spent to Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetData.spentToDate)}</div>
            <div className="text-sm text-muted-foreground mt-2">
              {spentPercentage.toFixed(1)}% of total budget
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Remaining Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(budgetData.remaining)}</div>
            <div className="text-sm text-muted-foreground mt-2">
              {(100 - spentPercentage).toFixed(1)}% remaining
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Budget Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={spentPercentage} className="mt-2" />
            <div className="text-sm text-muted-foreground mt-2">
              Budget utilization: {spentPercentage.toFixed(1)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Budget Breakdown by Phase */}
      <Card>
        <CardHeader>
          <CardTitle>Budget by Project Phase</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Phase</TableHead>
                <TableHead className="text-right">Allocated</TableHead>
                <TableHead className="text-right">Spent</TableHead>
                <TableHead className="text-right">Remaining</TableHead>
                <TableHead className="text-right">Progress</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {budgetData.phases.map((phase) => {
                const spentPerc = (phase.spent / phase.allocated) * 100;
                return (
                  <TableRow key={phase.id}>
                    <TableCell className="font-medium">{phase.name}</TableCell>
                    <TableCell className="text-right">{formatCurrency(phase.allocated)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(phase.spent)}</TableCell>
                    <TableCell className="text-right">{formatCurrency(phase.remaining)}</TableCell>
                    <TableCell className="text-right">{spentPerc.toFixed(0)}%</TableCell>
                    <TableCell>
                      <Badge 
                        variant={phase.status === 'completed' ? 'secondary' : phase.status === 'in-progress' ? 'default' : 'outline'}
                      >
                        {phase.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Budget by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {budgetData.categories.map((category) => {
                const spentPerc = (category.spent / category.allocated) * 100;
                const Icon = category.icon;
                return (
                  <div key={category.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{category.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatCurrency(category.spent)}</div>
                        <div className="text-xs text-muted-foreground">of {formatCurrency(category.allocated)}</div>
                      </div>
                    </div>
                    <Progress value={spentPerc} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Change Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Change Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {budgetData.changeOrders.map((changeOrder) => (
                <div key={changeOrder.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <div className="text-sm font-medium">{changeOrder.id}</div>
                    <div className="text-xs text-muted-foreground">{changeOrder.description}</div>
                    <div className="text-xs text-muted-foreground">{changeOrder.date}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-sm font-medium">{formatCurrency(changeOrder.amount)}</div>
                    <Badge 
                      variant={changeOrder.status === 'approved' ? 'secondary' : changeOrder.status === 'pending' ? 'outline' : 'destructive'}
                      className="text-xs"
                    >
                      {changeOrder.status.charAt(0).toUpperCase() + changeOrder.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}