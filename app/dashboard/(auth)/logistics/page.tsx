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
  Package,
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Download,
  Plus,
  Eye,
  Search,
  Filter,
  Calendar,
  MapPin,
  User,
  FileImage,
  Upload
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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { generateMeta } from "@/lib/utils";

interface MaterialDelivery {
  id: string;
  materialName: string;
  supplier: string;
  deliveryDate: string;
  quantity: number;
  unit: string;
  project: string;
  requestedBy: string;
  status: "pending" | "approved" | "rejected" | "delivered" | "received";
  approvedBy?: string;
  approvalDate?: string;
  rejectionReason?: string;
  estimatedCost: number;
  actualCost?: number;
  deliveryLocation: string;
  images: string[];
  notes?: string;
}

export default function Page() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [selectedDelivery, setSelectedDelivery] = React.useState<MaterialDelivery | null>(null);
  const [approvalDialogOpen, setApprovalDialogOpen] = React.useState(false);
  const [approvalNotes, setApprovalNotes] = React.useState("");
  const [imageGalleryOpen, setImageGalleryOpen] = React.useState(false);

  const data = React.useMemo<MaterialDelivery[]>(
    () => [
      {
        id: "1",
        materialName: "Concrete Mix (3000 PSI)",
        supplier: "Ready Mix Concrete Co",
        deliveryDate: "2024-01-20",
        quantity: 25,
        unit: "cubic yards",
        project: "Downtown Office",
        requestedBy: "James Wilson",
        status: "pending",
        estimatedCost: 3500,
        deliveryLocation: "Site A - Foundation Area",
        images: [
          "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&h=400&fit=crop"
        ],
        notes: "High-strength concrete for foundation work. Requires inspection upon delivery."
      },
      {
        id: "2",
        materialName: "Steel Rebar (#5)",
        supplier: "Metro Steel Supply",
        deliveryDate: "2024-01-18",
        quantity: 5000,
        unit: "linear feet",
        project: "Harbor Bridge",
        requestedBy: "Sarah Rodriguez",
        status: "approved",
        approvedBy: "Mike Chen",
        approvalDate: "2024-01-16",
        estimatedCost: 8200,
        actualCost: 8150,
        deliveryLocation: "Site B - Storage Yard",
        images: [
          "https://images.unsplash.com/photo-1565890560199-4fb27e96ca56?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&h=400&fit=crop"
        ],
        notes: "Grade 60 rebar for structural reinforcement. Store in dry conditions."
      },
      {
        id: "3",
        materialName: "Electrical Conduit (2-inch)",
        supplier: "PowerFlow Electric Supply",
        deliveryDate: "2024-01-22",
        quantity: 500,
        unit: "linear feet",
        project: "Retail Complex",
        requestedBy: "David Kim",
        status: "delivered",
        approvedBy: "Lisa Thompson",
        approvalDate: "2024-01-19",
        estimatedCost: 1200,
        actualCost: 1180,
        deliveryLocation: "Building B - Second Floor",
        images: [
          "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=400&fit=crop"
        ],
        notes: "PVC conduit for electrical rough-in. Inspect for damage upon receipt."
      },
      {
        id: "4",
        materialName: "Drywall Sheets (5/8-inch)",
        supplier: "Building Materials Plus",
        deliveryDate: "2024-01-25",
        quantity: 200,
        unit: "sheets",
        project: "Downtown Office",
        requestedBy: "Robert Taylor",
        status: "rejected",
        approvedBy: "Mike Chen",
        approvalDate: "2024-01-20",
        rejectionReason: "Budget constraints - need to revise quantity",
        estimatedCost: 2400,
        deliveryLocation: "Site A - Interior Storage",
        images: [
          "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600&h=400&fit=crop"
        ],
        notes: "Fire-rated drywall for interior walls. Request revised quote for 150 sheets."
      },
      {
        id: "5",
        materialName: "HVAC Ductwork",
        supplier: "Climate Control Systems",
        deliveryDate: "2024-01-19",
        quantity: 1,
        unit: "lot",
        project: "Retail Complex",
        requestedBy: "Amy Stevens",
        status: "received",
        approvedBy: "Sarah Rodriguez",
        approvalDate: "2024-01-15",
        estimatedCost: 4800,
        actualCost: 4950,
        deliveryLocation: "Building B - Mechanical Room",
        images: [
          "https://images.unsplash.com/photo-1621905252472-e8b2d0c6c746?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1593640495253-23196b7f6291?w=600&h=400&fit=crop"
        ],
        notes: "Custom fabricated ductwork. All pieces received and inspected. Quality approved."
      }
    ],
    []
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 flex items-center gap-1">
          <Clock className="h-3 w-3" />
          Pending Approval
        </Badge>;
      case 'approved':
        return <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Approved
        </Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
          <XCircle className="h-3 w-3" />
          Rejected
        </Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
          <Truck className="h-3 w-3" />
          Delivered
        </Badge>;
      case 'received':
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          Received
        </Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleApproval = (delivery: MaterialDelivery, approved: boolean) => {
    setSelectedDelivery(delivery);
    setApprovalDialogOpen(true);
    // In real app, this would update the delivery status
    console.log(`${approved ? 'Approved' : 'Rejected'} delivery:`, delivery.id);
  };

  const handleImageGallery = (delivery: MaterialDelivery) => {
    setSelectedDelivery(delivery);
    setImageGalleryOpen(true);
  };

  const columns = React.useMemo<ColumnDef<MaterialDelivery>[]>(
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
        accessorKey: "materialName",
        header: "Material",
        cell: ({ row }) => (
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-semibold">{row.original.materialName}</div>
                <div className="text-sm text-muted-foreground">
                  {row.original.quantity} {row.original.unit}
                </div>
              </div>
            </div>
          </div>
        )
      },
      {
        accessorKey: "supplier",
        header: "Supplier",
        cell: ({ row }) => (
          <div>
            <div className="font-medium">{row.original.supplier}</div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {row.original.deliveryLocation}
            </div>
          </div>
        )
      },
      {
        accessorKey: "project",
        header: "Project",
        cell: ({ row }) => (
          <Badge variant="outline">{row.original.project}</Badge>
        )
      },
      {
        accessorKey: "requestedBy",
        header: "Requested By",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src="" />
              <AvatarFallback className="text-xs">
                {row.original.requestedBy.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm">{row.original.requestedBy}</span>
          </div>
        )
      },
      {
        accessorKey: "deliveryDate",
        header: "Delivery Date",
        cell: ({ row }) => (
          <div className="flex items-center gap-1 text-sm">
            <Calendar className="h-3 w-3 text-muted-foreground" />
            {new Date(row.original.deliveryDate).toLocaleDateString()}
          </div>
        )
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => getStatusBadge(row.original.status)
      },
      {
        accessorKey: "cost",
        header: () => <div className="text-right">Cost</div>,
        cell: ({ row }) => (
          <div className="text-right">
            <div className="font-semibold">
              {formatCurrency(row.original.actualCost || row.original.estimatedCost)}
            </div>
            {row.original.actualCost && (
              <div className="text-xs text-muted-foreground">
                Est: {formatCurrency(row.original.estimatedCost)}
              </div>
            )}
          </div>
        )
      },
      {
        accessorKey: "images",
        header: "Images",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleImageGallery(row.original)}
              className="h-8 px-2 text-xs">
              <FileImage className="h-3 w-3 mr-1" />
              {row.original.images.length}
            </Button>
          </div>
        )
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            {row.original.status === 'pending' && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleApproval(row.original, true)}
                  className="h-8 px-2 text-xs text-green-600 hover:text-green-700">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Approve
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleApproval(row.original, false)}
                  className="h-8 px-2 text-xs text-red-600 hover:text-red-700">
                  <XCircle className="h-3 w-3 mr-1" />
                  Reject
                </Button>
              </>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                <DropdownMenuItem>Edit Delivery</DropdownMenuItem>
                <DropdownMenuItem>Track Delivery</DropdownMenuItem>
                <DropdownMenuItem>Generate Report</DropdownMenuItem>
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
  const totalDeliveries = data.length;
  const pendingApprovals = data.filter(d => d.status === 'pending').length;
  const totalValue = data.reduce((sum, d) => sum + (d.actualCost || d.estimatedCost), 0);
  const deliveredCount = data.filter(d => d.status === 'delivered' || d.status === 'received').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Material Management</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Delivery Request
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deliveries</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDeliveries}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">{deliveredCount} delivered</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingApprovals}</div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalValue)}</div>
            <p className="text-xs text-muted-foreground">
              All material orders
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Time Delivery</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">94%</div>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Materials Table */}
      <Card>
        <CardHeader>
          <CardTitle>Material Deliveries</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search materials..."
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
                      No material deliveries found.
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

      {/* Image Gallery Dialog */}
      <Dialog open={imageGalleryOpen} onOpenChange={setImageGalleryOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedDelivery?.materialName} - Images</DialogTitle>
            <DialogDescription>
              Material images for {selectedDelivery?.project}
            </DialogDescription>
          </DialogHeader>
          {selectedDelivery && selectedDelivery.images.length > 0 && (
            <div className="mt-4">
              <Carousel className="w-full max-w-3xl mx-auto">
                <CarouselContent>
                  {selectedDelivery.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="p-1">
                        <Card>
                          <CardContent className="flex aspect-video items-center justify-center p-6">
                            <img 
                              src={image} 
                              alt={`${selectedDelivery.materialName} - Image ${index + 1}`}
                              className="max-w-full max-h-full object-cover rounded-lg"
                            />
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <Dialog open={approvalDialogOpen} onOpenChange={setApprovalDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Material Delivery</DialogTitle>
            <DialogDescription>
              Review and approve/reject the delivery request for {selectedDelivery?.materialName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Material:</strong> {selectedDelivery?.materialName}
              </div>
              <div>
                <strong>Quantity:</strong> {selectedDelivery?.quantity} {selectedDelivery?.unit}
              </div>
              <div>
                <strong>Supplier:</strong> {selectedDelivery?.supplier}
              </div>
              <div>
                <strong>Estimated Cost:</strong> {selectedDelivery && formatCurrency(selectedDelivery.estimatedCost)}
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Notes</label>
              <Textarea
                placeholder="Add approval notes..."
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApprovalDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => {
                // Handle rejection
                setApprovalDialogOpen(false);
                setApprovalNotes("");
              }}>
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button 
              onClick={() => {
                // Handle approval
                setApprovalDialogOpen(false);
                setApprovalNotes("");
              }}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}