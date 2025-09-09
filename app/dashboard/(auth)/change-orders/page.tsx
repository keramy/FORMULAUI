"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Clock, 
  DollarSign, 
  AlertCircle, 
  CheckCircle2, 
  XCircle,
  Eye,
  Edit,
  Download,
  Calendar,
  User,
  Building
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ChangeOrder {
  id: string;
  number: string;
  title: string;
  description: string;
  projectId: string;
  projectName: string;
  requestedBy: string;
  requestedDate: string;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'executed';
  type: 'addition' | 'deletion' | 'modification';
  priority: 'low' | 'medium' | 'high' | 'critical';
  costImpact: number;
  timeImpact: number; // days
  reason: string;
  approvals: {
    projectManager: {
      status: 'pending' | 'approved' | 'rejected';
      approvedBy?: string;
      approvedDate?: string;
      comments?: string;
    };
    client: {
      status: 'pending' | 'approved' | 'rejected';
      approvedBy?: string;
      approvedDate?: string;
      comments?: string;
    };
  };
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
}

// Sample data
const changeOrders: ChangeOrder[] = [
  {
    id: "co-001",
    number: "CO-2024-001",
    title: "Additional electrical outlets in office areas",
    description: "Client requested 20 additional electrical outlets throughout the office space to accommodate new workstation layout.",
    projectId: "proj-002",
    projectName: "Corporate Office Build-Out",
    requestedBy: "Sarah Johnson",
    requestedDate: "2024-01-15",
    status: "approved",
    type: "addition",
    priority: "medium",
    costImpact: 8500,
    timeImpact: 3,
    reason: "Client requirement change",
    approvals: {
      projectManager: {
        status: "approved",
        approvedBy: "Mike Davis",
        approvedDate: "2024-01-17",
        comments: "Approved with minor modifications to outlet placement"
      },
      client: {
        status: "approved",
        approvedBy: "John Smith",
        approvedDate: "2024-01-18",
        comments: "Approved as submitted"
      }
    },
    attachments: ["electrical_plan_revision.pdf", "cost_breakdown.xlsx"],
    createdAt: "2024-01-15T09:30:00Z",
    updatedAt: "2024-01-18T14:22:00Z"
  },
  {
    id: "co-002",
    number: "CO-2024-002",
    title: "Upgrade flooring material in lobby",
    description: "Change from standard vinyl to premium marble flooring in main lobby area.",
    projectId: "proj-001",
    projectName: "Downtown Residential Tower",
    requestedBy: "Lisa Chen",
    requestedDate: "2024-01-20",
    status: "under_review",
    type: "modification",
    priority: "high",
    costImpact: 45000,
    timeImpact: 7,
    reason: "Design improvement",
    approvals: {
      projectManager: {
        status: "approved",
        approvedBy: "Mike Davis",
        approvedDate: "2024-01-22",
        comments: "Cost impact is significant but justified for lobby upgrade"
      },
      client: {
        status: "pending",
        comments: "Under review by client team"
      }
    },
    attachments: ["marble_samples.pdf", "lobby_renderings.pdf"],
    createdAt: "2024-01-20T11:15:00Z",
    updatedAt: "2024-01-22T16:45:00Z"
  },
  {
    id: "co-003",
    number: "CO-2024-003",
    title: "Remove planned conference room partition",
    description: "Client decided to eliminate the partition in Conference Room B to create larger open meeting space.",
    projectId: "proj-002",
    projectName: "Corporate Office Build-Out",
    requestedBy: "David Martinez",
    requestedDate: "2024-01-25",
    status: "rejected",
    type: "deletion",
    priority: "low",
    costImpact: -5200,
    timeImpact: -2,
    reason: "Space optimization",
    approvals: {
      projectManager: {
        status: "rejected",
        approvedBy: "Mike Davis",
        approvedDate: "2024-01-26",
        comments: "Structural implications require additional engineering review"
      },
      client: {
        status: "pending"
      }
    },
    createdAt: "2024-01-25T14:20:00Z",
    updatedAt: "2024-01-26T10:30:00Z"
  },
  {
    id: "co-004",
    number: "CO-2024-004",
    title: "Add smart building automation system",
    description: "Integration of IoT sensors and automated HVAC/lighting controls throughout the building.",
    projectId: "proj-001",
    projectName: "Downtown Residential Tower",
    requestedBy: "Robert Kim",
    requestedDate: "2024-01-28",
    status: "submitted",
    type: "addition",
    priority: "high",
    costImpact: 125000,
    timeImpact: 21,
    reason: "Technology upgrade",
    approvals: {
      projectManager: {
        status: "pending"
      },
      client: {
        status: "pending"
      }
    },
    attachments: ["automation_specs.pdf", "vendor_proposal.pdf"],
    createdAt: "2024-01-28T08:45:00Z",
    updatedAt: "2024-01-28T08:45:00Z"
  }
];

const statusColors = {
  draft: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  submitted: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  under_review: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  rejected: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  executed: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
};

const priorityColors = {
  low: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  medium: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
};

const typeColors = {
  addition: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  deletion: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  modification: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
};

export default function ChangeOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<ChangeOrder | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const filteredOrders = changeOrders.filter(order => {
    const matchesSearch = order.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.projectName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getApprovalStatus = (order: ChangeOrder) => {
    const pmStatus = order.approvals.projectManager.status;
    const clientStatus = order.approvals.client.status;
    
    if (pmStatus === 'approved' && clientStatus === 'approved') return 'fully_approved';
    if (pmStatus === 'rejected' || clientStatus === 'rejected') return 'rejected';
    if (pmStatus === 'approved' && clientStatus === 'pending') return 'partial_approval';
    return 'pending_review';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const ApprovalStatusBadge = ({ order }: { order: ChangeOrder }) => {
    const status = getApprovalStatus(order);
    
    switch (status) {
      case 'fully_approved':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle2 className="w-3 h-3 mr-1" />Fully Approved</Badge>;
      case 'partial_approval':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Awaiting Client</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800"><Clock className="w-3 h-3 mr-1" />Pending Review</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Change Orders</h1>
          <p className="text-muted-foreground">
            Manage project change orders with dual approval workflow
          </p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Change Order
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{changeOrders.length}</div>
            <p className="text-xs text-muted-foreground">
              Active change orders
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {changeOrders.filter(co => co.status === 'submitted' || co.status === 'under_review').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Impact</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(changeOrders.reduce((sum, co) => sum + co.costImpact, 0))}
            </div>
            <p className="text-xs text-muted-foreground">
              Combined cost impact
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Time Impact</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(changeOrders.reduce((sum, co) => sum + co.timeImpact, 0) / changeOrders.length)} days
            </div>
            <p className="text-xs text-muted-foreground">
              Average delay
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search change orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="under_review">Under Review</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
            <SelectItem value="executed">Executed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Change Orders Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order #</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Cost Impact</TableHead>
                <TableHead>Time Impact</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Approval Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.number}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.title}</div>
                      <div className="text-sm text-muted-foreground">
                        by {order.requestedBy} • {format(new Date(order.requestedDate), "MMM d, yyyy")}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Building className="w-4 h-4 mr-2 text-muted-foreground" />
                      {order.projectName}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={typeColors[order.type] + " capitalize"}>
                      {order.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={priorityColors[order.priority] + " capitalize"}>
                      {order.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={order.costImpact >= 0 ? "text-red-600" : "text-green-600"}>
                      {formatCurrency(order.costImpact)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className={order.timeImpact > 0 ? "text-red-600" : order.timeImpact < 0 ? "text-green-600" : ""}>
                      {order.timeImpact > 0 ? `+${order.timeImpact}` : order.timeImpact} days
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[order.status] + " capitalize"}>
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ApprovalStatusBadge order={order} />
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <span className="sr-only">Actions</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                          </svg>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Export PDF
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detailed View Dialog */}
      {selectedOrder && (
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                {selectedOrder.number} - {selectedOrder.title}
              </DialogTitle>
              <DialogDescription>
                Change order details and approval workflow
              </DialogDescription>
            </DialogHeader>
            
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="approvals">Approvals</TabsTrigger>
                <TabsTrigger value="attachments">Attachments</TabsTrigger>
              </TabsList>
              
              <TabsContent value="details" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Project</Label>
                    <p className="text-sm text-muted-foreground">{selectedOrder.projectName}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Requested By</Label>
                    <p className="text-sm text-muted-foreground">{selectedOrder.requestedBy}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Request Date</Label>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(selectedOrder.requestedDate), "MMMM d, yyyy")}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Type</Label>
                    <Badge className={typeColors[selectedOrder.type] + " capitalize mt-1"}>
                      {selectedOrder.type}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Priority</Label>
                    <Badge className={priorityColors[selectedOrder.priority] + " capitalize mt-1"}>
                      {selectedOrder.priority}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Status</Label>
                    <Badge className={statusColors[selectedOrder.status] + " capitalize mt-1"}>
                      {selectedOrder.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Description</Label>
                  <p className="text-sm text-muted-foreground mt-1">{selectedOrder.description}</p>
                </div>
                
                <div>
                  <Label className="text-sm font-medium">Reason</Label>
                  <p className="text-sm text-muted-foreground mt-1">{selectedOrder.reason}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Cost Impact</Label>
                    <p className={`text-lg font-semibold ${selectedOrder.costImpact >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {formatCurrency(selectedOrder.costImpact)}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Time Impact</Label>
                    <p className={`text-lg font-semibold ${selectedOrder.timeImpact > 0 ? 'text-red-600' : selectedOrder.timeImpact < 0 ? 'text-green-600' : ''}`}>
                      {selectedOrder.timeImpact > 0 ? `+${selectedOrder.timeImpact}` : selectedOrder.timeImpact} days
                    </p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="approvals" className="space-y-4">
                <div className="space-y-4">
                  {/* Project Manager Approval */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Project Manager Approval
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Status:</span>
                        <Badge className={
                          selectedOrder.approvals.projectManager.status === 'approved' ? 'bg-green-100 text-green-800' :
                          selectedOrder.approvals.projectManager.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {selectedOrder.approvals.projectManager.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.projectManager.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.projectManager.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.projectManager.status.charAt(0).toUpperCase() + selectedOrder.approvals.projectManager.status.slice(1)}
                        </Badge>
                      </div>
                      
                      {selectedOrder.approvals.projectManager.approvedBy && (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Approved By:</span>
                            <span>{selectedOrder.approvals.projectManager.approvedBy}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Date:</span>
                            <span>{format(new Date(selectedOrder.approvals.projectManager.approvedDate!), "MMM d, yyyy")}</span>
                          </div>
                        </>
                      )}
                      
                      {selectedOrder.approvals.projectManager.comments && (
                        <div>
                          <span className="font-medium">Comments:</span>
                          <p className="text-sm text-muted-foreground mt-1">{selectedOrder.approvals.projectManager.comments}</p>
                        </div>
                      )}
                      
                      {selectedOrder.approvals.projectManager.status === 'pending' && (
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  
                  {/* Client Approval */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Building className="w-5 h-5" />
                        Client Approval
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Status:</span>
                        <Badge className={
                          selectedOrder.approvals.client.status === 'approved' ? 'bg-green-100 text-green-800' :
                          selectedOrder.approvals.client.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {selectedOrder.approvals.client.status === 'approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.client.status === 'rejected' && <XCircle className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.client.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {selectedOrder.approvals.client.status.charAt(0).toUpperCase() + selectedOrder.approvals.client.status.slice(1)}
                        </Badge>
                      </div>
                      
                      {selectedOrder.approvals.client.approvedBy && (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Approved By:</span>
                            <span>{selectedOrder.approvals.client.approvedBy}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Date:</span>
                            <span>{format(new Date(selectedOrder.approvals.client.approvedDate!), "MMM d, yyyy")}</span>
                          </div>
                        </>
                      )}
                      
                      {selectedOrder.approvals.client.comments && (
                        <div>
                          <span className="font-medium">Comments:</span>
                          <p className="text-sm text-muted-foreground mt-1">{selectedOrder.approvals.client.comments}</p>
                        </div>
                      )}
                      
                      {selectedOrder.approvals.client.status === 'pending' && selectedOrder.approvals.projectManager.status === 'approved' && (
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}
                      
                      {selectedOrder.approvals.client.status === 'pending' && selectedOrder.approvals.projectManager.status === 'pending' && (
                        <p className="text-sm text-muted-foreground">
                          Waiting for Project Manager approval first
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="attachments" className="space-y-4">
                {selectedOrder.attachments && selectedOrder.attachments.length > 0 ? (
                  <div className="space-y-2">
                    {selectedOrder.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">{attachment}</span>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">No attachments</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                Close
              </Button>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}