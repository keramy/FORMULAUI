"use client";

import * as React from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  type SortingState,
  type RowSelectionState
} from "@tanstack/react-table";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  Plus,
  Search,
  Calendar,
  Building,
  User,
  Eye,
  Send,
  Reply
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { generateMeta } from "@/lib/utils";

interface RFI {
  id: string;
  rfiNumber: string;
  subject: string;
  project: string;
  trade: string;
  submittedBy: string;
  assignedTo: string;
  submissionDate: string;
  dueDate: string;
  status: "open" | "responded" | "closed" | "overdue";
  priority: "low" | "medium" | "high" | "critical";
  question: string;
  response?: string;
  responseDate?: string;
  respondedBy?: string;
  attachments: number;
}

export default function RFIPage() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [selectedRFI, setSelectedRFI] = React.useState<RFI | null>(null);
  const [rfiDialogOpen, setRfiDialogOpen] = React.useState(false);
  const [createRfiOpen, setCreateRfiOpen] = React.useState(false);
  const [responseText, setResponseText] = React.useState("");

  const data = React.useMemo<RFI[]>(
    () => [
      {
        id: "1",
        rfiNumber: "RFI-2024-001",
        subject: "Foundation depth clarification",
        project: "Downtown Office",
        trade: "Structural",
        submittedBy: "James Wilson",
        assignedTo: "Sarah Rodriguez",
        submissionDate: "2024-01-15",
        dueDate: "2024-01-22",
        status: "responded",
        priority: "high",
        question: "The structural drawings show foundation depth as 8 feet, but the geotechnical report recommends 10 feet for this soil condition. Which specification should we follow? Also, should we use additional reinforcement at the increased depth?",
        response: "Follow the geotechnical report recommendation of 10 feet depth. The structural drawings will be updated with revision C to reflect this change. Yes, add #5 rebar at 12\" o.c. both ways for the additional depth as shown in detail 3/S-101.",
        responseDate: "2024-01-18",
        respondedBy: "Sarah Rodriguez",
        attachments: 3
      },
      {
        id: "2",
        rfiNumber: "RFI-2024-002",
        subject: "HVAC ductwork routing conflict",
        project: "Harbor Bridge",
        trade: "Mechanical",
        submittedBy: "Robert Taylor",
        assignedTo: "Mike Chen",
        submissionDate: "2024-01-20",
        dueDate: "2024-01-27",
        status: "open",
        priority: "medium",
        question: "The main supply ductwork shown on drawing M-301 conflicts with the structural beam at grid B-3. The clearance is only 8 inches but we need 12 inches minimum. Can we reroute the ductwork below the beam or should we use a smaller duct size?",
        attachments: 2
      },
      {
        id: "3",
        rfiNumber: "RFI-2024-003",
        subject: "Electrical panel location access",
        project: "Retail Complex",
        trade: "Electrical",
        submittedBy: "David Kim",
        assignedTo: "Emily Rodriguez",
        submissionDate: "2024-01-18",
        dueDate: "2024-01-25",
        status: "overdue",
        priority: "critical",
        question: "The main electrical panel location on drawing E-101 is in a storage room that will have shelving units installed. This violates NEC clearance requirements. Please provide an alternative location or confirm if we can relocate the panel to the adjacent utility room.",
        attachments: 1
      },
      {
        id: "4",
        rfiNumber: "RFI-2024-004",
        subject: "Fire-rated assembly specification",
        project: "Downtown Office",
        trade: "Architectural",
        submittedBy: "Lisa Thompson",
        assignedTo: "Sarah Rodriguez",
        submissionDate: "2024-01-22",
        dueDate: "2024-01-29",
        status: "open",
        priority: "medium",
        question: "Drawing A-201 shows fire-rated wall assembly but doesn't specify the rating duration. The building code requires 2-hour rating for this application. Please confirm the assembly details and provide the UL listing number for the specified system.",
        attachments: 0
      },
      {
        id: "5",
        rfiNumber: "RFI-2024-005",
        subject: "Concrete mix design temperature",
        project: "Harbor Bridge",
        trade: "Concrete",
        submittedBy: "Carlos Martinez",
        assignedTo: "Mike Chen",
        submissionDate: "2024-01-25",
        dueDate: "2024-02-01",
        status: "responded",
        priority: "low",
        question: "The specifications call for cold weather concreting procedures but don't specify the temperature threshold. Current forecast shows temperatures between 35-45°F during pour week. Do we need to implement heating measures and what are the required concrete additives?",
        response: "Implement cold weather procedures when temperature is below 40°F. Use Type III cement and calcium chloride accelerator at 2% by weight. Provide heated enclosures and maintain concrete temperature at minimum 50°F for first 72 hours.",
        responseDate: "2024-01-26",
        respondedBy: "Mike Chen",
        attachments: 1
      }
    ],
    []
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
          <HelpCircle className="h-3 w-3" />
          Open
        </Badge>;
      case 'responded':
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Responded
        </Badge>;
      case 'closed':
        return <Badge className="bg-gray-100 text-gray-800 flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Closed
        </Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
          <AlertTriangle className="h-3 w-3" />
          Overdue
        </Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const handleViewRFI = (rfi: RFI) => {
    setSelectedRFI(rfi);
    setRfiDialogOpen(true);
  };

  const handleSubmitResponse = () => {
    if (selectedRFI && responseText.trim()) {
      // In real app, this would submit the response
      console.log('Submitting response:', responseText);
      setResponseText("");
      setRfiDialogOpen(false);
    }
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status === 'closed' || status === 'responded') return false;
    return new Date(dueDate) < new Date();
  };

  const columns = React.useMemo<ColumnDef<RFI>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false
      },
      {
        accessorKey: "rfiNumber",
        header: "RFI Number",
        cell: ({ row }) => (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-semibold">{row.original.rfiNumber}</div>
                <div className="text-sm text-muted-foreground truncate max-w-48">
                  {row.original.subject}
                </div>
              </div>
            </div>
          </div>
        )
      },
      {
        accessorKey: "project",
        header: "Project",
        cell: ({ row }) => (
          <div>
            <Badge variant="outline" className="flex items-center gap-1 w-fit">
              <Building className="h-3 w-3" />
              {row.original.project}
            </Badge>
            <div className="text-sm text-muted-foreground mt-1">{row.original.trade}</div>
          </div>
        )
      },
      {
        accessorKey: "submittedBy",
        header: "Submitted By",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src="" />
              <AvatarFallback className="text-xs">
                {row.original.submittedBy.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="text-sm">{row.original.submittedBy}</div>
              <div className="text-xs text-muted-foreground">
                {new Date(row.original.submissionDate).toLocaleDateString()}
              </div>
            </div>
          </div>
        )
      },
      {
        accessorKey: "assignedTo",
        header: "Assigned To",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src="" />
              <AvatarFallback className="text-xs">
                {row.original.assignedTo.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm">{row.original.assignedTo}</span>
          </div>
        )
      },
      {
        accessorKey: "dueDate",
        header: "Due Date",
        cell: ({ row }) => (
          <div className="text-sm">
            <div className={
              isOverdue(row.original.dueDate, row.original.status) 
                ? "text-red-600 font-medium" 
                : "text-foreground"
            }>
              {new Date(row.original.dueDate).toLocaleDateString()}
            </div>
            {isOverdue(row.original.dueDate, row.original.status) && (
              <div className="text-xs text-red-500">Overdue</div>
            )}
          </div>
        )
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => getStatusBadge(row.original.status)
      },
      {
        accessorKey: "priority",
        header: "Priority",
        cell: ({ row }) => getPriorityBadge(row.original.priority)
      },
      {
        accessorKey: "attachments",
        header: "Attachments",
        cell: ({ row }) => (
          <div className="text-center">
            <div className="text-sm">{row.original.attachments}</div>
          </div>
        )
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleViewRFI(row.original)}
              className="h-8 px-2 text-xs">
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Reply className="h-4 w-4 mr-2" />
                  Reply
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Add Comment
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )
      }
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      rowSelection,
      globalFilter
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  });

  // Summary metrics
  const totalRFIs = data.length;
  const openRFIs = data.filter(r => r.status === 'open').length;
  const overdueRFIs = data.filter(r => r.status === 'overdue').length;
  const respondedRFIs = data.filter(r => r.status === 'responded' || r.status === 'closed').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">RFIs (Request for Information)</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setCreateRfiOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create RFI
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total RFIs</CardTitle>
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRFIs}</div>
            <p className="text-xs text-muted-foreground">
              Across all projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open RFIs</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{openRFIs}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting response
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueRFIs}</div>
            <p className="text-xs text-muted-foreground">
              Past due date
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Responded</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{respondedRFIs}</div>
            <p className="text-xs text-muted-foreground">
              Complete responses
            </p>
          </CardContent>
        </Card>
      </div>

      {/* RFIs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Request for Information</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search RFIs..."
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="pl-9 max-w-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                      className={row.original.status === 'overdue' ? "bg-red-50" : ""}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="h-24 text-center">
                      No RFIs found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between space-x-2 py-4">
            <div className="flex-1 text-sm text-muted-foreground">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <div className="space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}>
                <ChevronLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}>
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* RFI Details Dialog */}
      <Dialog open={rfiDialogOpen} onOpenChange={setRfiDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              {selectedRFI?.rfiNumber} - {selectedRFI?.subject}
            </DialogTitle>
            <DialogDescription>
              {selectedRFI?.project} - {selectedRFI?.trade}
            </DialogDescription>
          </DialogHeader>
          {selectedRFI && (
            <div className="space-y-6">
              {/* RFI Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Submitted by:</span> {selectedRFI.submittedBy}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Assigned to:</span> {selectedRFI.assignedTo}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Status:</span> {getStatusBadge(selectedRFI.status)}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Submission Date:</span> {new Date(selectedRFI.submissionDate).toLocaleDateString()}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Due Date:</span> {new Date(selectedRFI.dueDate).toLocaleDateString()}
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">Priority:</span> {getPriorityBadge(selectedRFI.priority)}
                  </div>
                </div>
              </div>

              <Separator />

              {/* Question */}
              <div className="space-y-2">
                <h3 className="font-medium">Question</h3>
                <div className="bg-blue-50 p-4 rounded-lg border">
                  <p className="text-sm whitespace-pre-wrap">{selectedRFI.question}</p>
                </div>
              </div>

              {/* Response */}
              {selectedRFI.response ? (
                <div className="space-y-2">
                  <h3 className="font-medium">Response</h3>
                  <div className="bg-green-50 p-4 rounded-lg border">
                    <p className="text-sm whitespace-pre-wrap">{selectedRFI.response}</p>
                    <div className="mt-3 pt-3 border-t border-green-200">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-xs">
                            {selectedRFI.respondedBy?.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span>Responded by {selectedRFI.respondedBy} on {selectedRFI.responseDate ? new Date(selectedRFI.responseDate).toLocaleDateString() : ''}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                selectedRFI.status === 'open' && (
                  <div className="space-y-2">
                    <h3 className="font-medium">Add Response</h3>
                    <Textarea
                      placeholder="Enter your response..."
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      rows={4}
                    />
                  </div>
                )
              )}

              {/* Attachments */}
              {selectedRFI.attachments > 0 && (
                <div className="space-y-2">
                  <h3 className="font-medium">Attachments ({selectedRFI.attachments})</h3>
                  <div className="flex gap-2">
                    {/* Mock attachment buttons */}
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Drawing-Detail.pdf
                    </Button>
                    {selectedRFI.attachments > 1 && (
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Site-Photo.jpg
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setRfiDialogOpen(false)}>
              Close
            </Button>
            {selectedRFI?.status === 'open' && (
              <Button onClick={handleSubmitResponse} disabled={!responseText.trim()}>
                <Send className="h-4 w-4 mr-2" />
                Submit Response
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create RFI Dialog */}
      <Dialog open={createRfiOpen} onOpenChange={setCreateRfiOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New RFI</DialogTitle>
            <DialogDescription>
              Submit a request for information to get project clarifications
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Project</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="downtown-office">Downtown Office</SelectItem>
                    <SelectItem value="harbor-bridge">Harbor Bridge</SelectItem>
                    <SelectItem value="retail-complex">Retail Complex</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Trade</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select trade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="structural">Structural</SelectItem>
                    <SelectItem value="architectural">Architectural</SelectItem>
                    <SelectItem value="mechanical">Mechanical</SelectItem>
                    <SelectItem value="electrical">Electrical</SelectItem>
                    <SelectItem value="plumbing">Plumbing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Brief description of the question" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Assign To</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select assignee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sarah-rodriguez">Sarah Rodriguez</SelectItem>
                    <SelectItem value="mike-chen">Mike Chen</SelectItem>
                    <SelectItem value="emily-rodriguez">Emily Rodriguez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Priority</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Question</label>
              <Textarea 
                placeholder="Provide detailed question or clarification needed..."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Attachments</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <HelpCircle className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">Drop files here or click to browse</p>
                <p className="text-xs text-gray-400 mt-1">PDF, images, or drawing files</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateRfiOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setCreateRfiOpen(false)}>
              <Send className="h-4 w-4 mr-2" />
              Submit RFI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}