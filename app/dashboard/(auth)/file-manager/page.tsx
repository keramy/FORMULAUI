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
  FileText,
  Download,
  Plus,
  Eye,
  Search,
  Calendar,
  User,
  Building,
  CheckCircle,
  AlertTriangle,
  Clock,
  Upload,
  History,
  FileImage,
  Layers,
  ArrowUpCircle,
  FileCheck
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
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
import { generateMeta } from "@/lib/utils";

interface ShopDrawing {
  id: string;
  drawingNumber: string;
  title: string;
  project: string;
  trade: string;
  currentRevision: string;
  status: "draft" | "submitted" | "under_review" | "approved" | "rejected" | "superseded";
  submittedBy: string;
  reviewedBy?: string;
  submissionDate: string;
  reviewDate?: string;
  approvalDate?: string;
  fileSize: number;
  fileType: string;
  revisions: DrawingRevision[];
  comments?: string;
  priority: "low" | "medium" | "high" | "critical";
}

interface DrawingRevision {
  revision: string;
  date: string;
  description: string;
  submittedBy: string;
  status: string;
  comments?: string;
}

export default function Page() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [selectedDrawing, setSelectedDrawing] = React.useState<ShopDrawing | null>(null);
  const [revisionsDialogOpen, setRevisionsDialogOpen] = React.useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = React.useState(false);

  const data = React.useMemo<ShopDrawing[]>(
    () => [
      {
        id: "1",
        drawingNumber: "S-101",
        title: "Foundation Plan - Phase 1",
        project: "Downtown Office",
        trade: "Structural",
        currentRevision: "Rev C",
        status: "approved",
        submittedBy: "James Wilson",
        reviewedBy: "Sarah Rodriguez",
        submissionDate: "2024-01-15",
        reviewDate: "2024-01-18",
        approvalDate: "2024-01-20",
        fileSize: 2.4,
        fileType: "PDF",
        priority: "high",
        revisions: [
          {
            revision: "Rev A",
            date: "2024-01-10",
            description: "Initial submission",
            submittedBy: "James Wilson",
            status: "rejected",
            comments: "Dimensions need clarification"
          },
          {
            revision: "Rev B", 
            date: "2024-01-12",
            description: "Updated dimensions per comments",
            submittedBy: "James Wilson",
            status: "under_review",
            comments: "Structural load calculations needed"
          },
          {
            revision: "Rev C",
            date: "2024-01-15",
            description: "Added structural calculations",
            submittedBy: "James Wilson",
            status: "approved"
          }
        ],
        comments: "Foundation plan approved with structural calculations. Proceed with construction."
      },
      {
        id: "2",
        drawingNumber: "A-201",
        title: "2nd Floor Plan",
        project: "Retail Complex",
        trade: "Architectural",
        currentRevision: "Rev B",
        status: "under_review",
        submittedBy: "Emily Rodriguez",
        reviewedBy: "Mike Chen",
        submissionDate: "2024-01-22",
        reviewDate: "2024-01-23",
        fileSize: 3.1,
        fileType: "DWG",
        priority: "medium",
        revisions: [
          {
            revision: "Rev A",
            date: "2024-01-20",
            description: "Initial floor plan layout",
            submittedBy: "Emily Rodriguez",
            status: "rejected",
            comments: "Fire egress routes need revision"
          },
          {
            revision: "Rev B",
            date: "2024-01-22",
            description: "Updated egress routes and fire ratings",
            submittedBy: "Emily Rodriguez",
            status: "under_review"
          }
        ]
      },
      {
        id: "3",
        drawingNumber: "E-301",
        title: "Electrical Panel Schedule",
        project: "Harbor Bridge",
        trade: "Electrical",
        currentRevision: "Rev A",
        status: "submitted",
        submittedBy: "David Kim",
        submissionDate: "2024-01-25",
        fileSize: 1.8,
        fileType: "PDF",
        priority: "high",
        revisions: [
          {
            revision: "Rev A",
            date: "2024-01-25",
            description: "Initial electrical panel layout and specifications",
            submittedBy: "David Kim",
            status: "submitted"
          }
        ]
      },
      {
        id: "4",
        drawingNumber: "M-401",
        title: "HVAC Ductwork Layout",
        project: "Downtown Office",
        trade: "Mechanical",
        currentRevision: "Rev D",
        status: "rejected",
        submittedBy: "Robert Taylor",
        reviewedBy: "Sarah Rodriguez",
        submissionDate: "2024-01-20",
        reviewDate: "2024-01-24",
        fileSize: 4.2,
        fileType: "DWG",
        priority: "medium",
        revisions: [
          {
            revision: "Rev A",
            date: "2024-01-12",
            description: "Initial ductwork layout",
            submittedBy: "Robert Taylor",
            status: "rejected",
            comments: "Conflicts with structural elements"
          },
          {
            revision: "Rev B",
            date: "2024-01-15",
            description: "Resolved structural conflicts",
            submittedBy: "Robert Taylor", 
            status: "rejected",
            comments: "Insufficient return air capacity"
          },
          {
            revision: "Rev C",
            date: "2024-01-18",
            description: "Increased return air capacity",
            submittedBy: "Robert Taylor",
            status: "rejected",
            comments: "Access for maintenance not adequate"
          },
          {
            revision: "Rev D",
            date: "2024-01-20",
            description: "Added maintenance access points",
            submittedBy: "Robert Taylor",
            status: "rejected",
            comments: "Energy calculations do not meet code requirements"
          }
        ],
        comments: "Drawing requires energy efficiency calculations to meet current building codes."
      },
      {
        id: "5",
        drawingNumber: "P-501",
        title: "Plumbing Riser Diagram",
        project: "Retail Complex",
        trade: "Plumbing",
        currentRevision: "Rev A",
        status: "draft",
        submittedBy: "Lisa Thompson",
        submissionDate: "2024-01-26",
        fileSize: 2.1,
        fileType: "PDF",
        priority: "low",
        revisions: [
          {
            revision: "Rev A",
            date: "2024-01-26",
            description: "Initial plumbing riser layout",
            submittedBy: "Lisa Thompson",
            status: "draft"
          }
        ]
      }
    ],
    []
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-800 flex items-center gap-1">
          <FileText className="h-3 w-3" />
          Draft
        </Badge>;
      case 'submitted':
        return <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
          <ArrowUpCircle className="h-3 w-3" />
          Submitted
        </Badge>;
      case 'under_review':
        return <Badge className="bg-yellow-100 text-yellow-800 flex items-center gap-1">
          <Clock className="h-3 w-3" />
          Under Review
        </Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Approved
        </Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
          <AlertTriangle className="h-3 w-3" />
          Rejected
        </Badge>;
      case 'superseded':
        return <Badge className="bg-gray-100 text-gray-600 flex items-center gap-1">
          <Layers className="h-3 w-3" />
          Superseded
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

  const formatFileSize = (sizeInMB: number) => {
    return `${sizeInMB.toFixed(1)} MB`;
  };

  const handleViewRevisions = (drawing: ShopDrawing) => {
    setSelectedDrawing(drawing);
    setRevisionsDialogOpen(true);
  };

  const columns = React.useMemo<ColumnDef<ShopDrawing>[]>(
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
        accessorKey: "drawingNumber",
        header: "Drawing",
        cell: ({ row }) => (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileImage className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-semibold">{row.original.drawingNumber}</div>
                <div className="text-sm text-muted-foreground">{row.original.title}</div>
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
        accessorKey: "currentRevision",
        header: "Current Rev",
        cell: ({ row }) => (
          <div className="text-center">
            <Badge variant="secondary">{row.original.currentRevision}</Badge>
            <div className="text-xs text-muted-foreground mt-1">
              {row.original.revisions.length} revision{row.original.revisions.length !== 1 ? 's' : ''}
            </div>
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
        accessorKey: "fileInfo",
        header: "File Info",
        cell: ({ row }) => (
          <div className="text-sm">
            <div>{row.original.fileType}</div>
            <div className="text-muted-foreground">{formatFileSize(row.original.fileSize)}</div>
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
              onClick={() => handleViewRevisions(row.original)}
              className="h-8 px-2 text-xs">
              <History className="h-3 w-3 mr-1" />
              History
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Eye className="h-4 w-4 mr-2" />
                  View Drawing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Revision
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileCheck className="h-4 w-4 mr-2" />
                  Approve/Reject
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
    getPaginationRowModel: getPaginationRowModel()
  });

  // Summary metrics
  const totalDrawings = data.length;
  const pendingReview = data.filter(d => d.status === 'submitted' || d.status === 'under_review').length;
  const approvedCount = data.filter(d => d.status === 'approved').length;
  const rejectedCount = data.filter(d => d.status === 'rejected').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Shop Drawings</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={() => setUploadDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Upload Drawing
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Drawings</CardTitle>
            <FileImage className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDrawings}</div>
            <p className="text-xs text-muted-foreground">
              Across all projects
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingReview}</div>
            <p className="text-xs text-muted-foreground">
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedCount}</div>
            <p className="text-xs text-muted-foreground">
              Ready for construction
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
            <p className="text-xs text-muted-foreground">
              Need resubmission
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Shop Drawings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Shop Drawings</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search drawings..."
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
                      data-state={row.getIsSelected() && "selected"}>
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
                      No shop drawings found.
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

      {/* Revision History Dialog */}
      <Dialog open={revisionsDialogOpen} onOpenChange={setRevisionsDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedDrawing?.drawingNumber} - Revision History</DialogTitle>
            <DialogDescription>
              {selectedDrawing?.title} - {selectedDrawing?.project}
            </DialogDescription>
          </DialogHeader>
          {selectedDrawing && (
            <div className="space-y-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Revision</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Submitted By</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Comments</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedDrawing.revisions.map((revision, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Badge variant={revision.revision === selectedDrawing.currentRevision ? "default" : "outline"}>
                            {revision.revision}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(revision.date).toLocaleDateString()}</TableCell>
                        <TableCell>{revision.description}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {revision.submittedBy.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            {revision.submittedBy}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(revision.status)}</TableCell>
                        <TableCell>{revision.comments || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Upload Drawing Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload New Shop Drawing</DialogTitle>
            <DialogDescription>
              Upload a new shop drawing or revision to the system
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Drawing Number</label>
                <Input placeholder="e.g., S-101" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Revision</label>
                <Input placeholder="e.g., Rev A" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input placeholder="Drawing title" />
            </div>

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
              <label className="text-sm font-medium">Description</label>
              <Textarea placeholder="Description of changes or initial submission..." />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">File</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-500">Drop files here or click to browse</p>
                <p className="text-xs text-gray-400 mt-1">PDF, DWG, or image files up to 50MB</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setUploadDialogOpen(false)}>
              <Upload className="h-4 w-4 mr-2" />
              Upload Drawing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}