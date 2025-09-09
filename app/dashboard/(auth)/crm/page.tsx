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
  Building,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  TrendingDown,
  Award,
  AlertTriangle,
  Download,
  Plus,
  Star,
  DollarSign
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
import { Progress } from "@/components/ui/progress";
import { generateMeta } from "@/lib/utils";

interface Subcontractor {
  id: string;
  name: string;
  trade: string;
  licenseNumber: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  isActive: boolean;
  rating: number;
  activeProjects: number;
  completedProjects: number;
  totalValue: number;
  onTimeCompletion: number;
  qualityScore: number;
  safetyRecord: "excellent" | "good" | "needs_improvement" | "poor";
  lastPayment: string;
  pendingPayments: number;
}

export default function Page() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");

  const data = React.useMemo<Subcontractor[]>(
    () => [
      {
        id: "1",
        name: "EarthWorks LLC",
        trade: "Excavation",
        licenseNumber: "EXC-2024-001",
        contactPerson: "Mike Chen",
        phone: "(555) 123-4567",
        email: "mike@earthworksllc.com",
        address: "123 Industrial Ave, City, ST",
        isActive: true,
        rating: 4.8,
        activeProjects: 3,
        completedProjects: 25,
        totalValue: 450000,
        onTimeCompletion: 96,
        qualityScore: 92,
        safetyRecord: "excellent",
        lastPayment: "2024-01-15",
        pendingPayments: 25000
      },
      {
        id: "2", 
        name: "Concrete Masters Inc",
        trade: "Concrete",
        licenseNumber: "CON-2024-002",
        contactPerson: "Sarah Rodriguez",
        phone: "(555) 234-5678",
        email: "sarah@concretemasters.com",
        address: "456 Builder St, City, ST",
        isActive: true,
        rating: 4.5,
        activeProjects: 2,
        completedProjects: 18,
        totalValue: 320000,
        onTimeCompletion: 89,
        qualityScore: 88,
        safetyRecord: "good",
        lastPayment: "2024-01-12",
        pendingPayments: 45000
      },
      {
        id: "3",
        name: "SteelTech Construction",
        trade: "Steel Work",
        licenseNumber: "STL-2024-003",
        contactPerson: "James Wilson",
        phone: "(555) 345-6789",
        email: "james@steeltech.com",
        address: "789 Steel Way, City, ST",
        isActive: true,
        rating: 4.9,
        activeProjects: 4,
        completedProjects: 32,
        totalValue: 680000,
        onTimeCompletion: 98,
        qualityScore: 95,
        safetyRecord: "excellent",
        lastPayment: "2024-01-18",
        pendingPayments: 0
      },
      {
        id: "4",
        name: "PowerFlow Electric",
        trade: "Electrical",
        licenseNumber: "ELE-2024-004",
        contactPerson: "Lisa Thompson",
        phone: "(555) 456-7890",
        email: "lisa@powerflow.com",
        address: "321 Electric Blvd, City, ST",
        isActive: true,
        rating: 4.2,
        activeProjects: 2,
        completedProjects: 15,
        totalValue: 280000,
        onTimeCompletion: 82,
        qualityScore: 85,
        safetyRecord: "good",
        lastPayment: "2024-01-10",
        pendingPayments: 15000
      },
      {
        id: "5",
        name: "Climate Control Systems",
        trade: "HVAC",
        licenseNumber: "HVA-2024-005",
        contactPerson: "Robert Taylor",
        phone: "(555) 567-8901",
        email: "robert@climatecontrol.com",
        address: "654 HVAC Drive, City, ST",
        isActive: false,
        rating: 3.8,
        activeProjects: 0,
        completedProjects: 12,
        totalValue: 190000,
        onTimeCompletion: 75,
        qualityScore: 78,
        safetyRecord: "needs_improvement",
        lastPayment: "2023-12-20",
        pendingPayments: 8000
      }
    ],
    []
  );

  const getSafetyBadge = (record: string) => {
    switch (record) {
      case 'excellent':
        return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
      case 'good':
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
      case 'needs_improvement':
        return <Badge className="bg-yellow-100 text-yellow-800">Needs Improvement</Badge>;
      case 'poor':
        return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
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

  const columns = React.useMemo<ColumnDef<Subcontractor>[]>(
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
        accessorKey: "name",
        header: "Subcontractor",
        cell: ({ row }) => (
          <div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4 text-muted-foreground" />
              <div>
                <div className="font-semibold">{row.original.name}</div>
                <div className="text-sm text-muted-foreground">{row.original.trade}</div>
              </div>
              {!row.original.isActive && (
                <Badge variant="secondary">Inactive</Badge>
              )}
            </div>
          </div>
        )
      },
      {
        accessorKey: "contactPerson",
        header: "Contact",
        cell: ({ row }) => (
          <div className="space-y-1">
            <div className="font-medium">{row.original.contactPerson}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Phone className="h-3 w-3" />
              {row.original.phone}
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Mail className="h-3 w-3" />
              {row.original.email}
            </div>
          </div>
        )
      },
      {
        accessorKey: "performance",
        header: "Performance",
        cell: ({ row }) => (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(row.original.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {row.original.rating.toFixed(1)}
              </span>
            </div>
            <div className="text-xs space-y-1">
              <div>On-time: {row.original.onTimeCompletion}%</div>
              <div>Quality: {row.original.qualityScore}%</div>
            </div>
          </div>
        )
      },
      {
        accessorKey: "projects",
        header: "Projects",
        cell: ({ row }) => (
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">
              {row.original.activeProjects}
            </div>
            <div className="text-xs text-muted-foreground">Active</div>
            <div className="text-xs text-muted-foreground">
              {row.original.completedProjects} completed
            </div>
          </div>
        )
      },
      {
        accessorKey: "totalValue",
        header: () => <div className="text-right">Contract Value</div>,
        cell: ({ row }) => (
          <div className="text-right">
            <div className="font-semibold">
              {formatCurrency(row.original.totalValue)}
            </div>
            {row.original.pendingPayments > 0 && (
              <div className="text-xs text-red-600">
                {formatCurrency(row.original.pendingPayments)} pending
              </div>
            )}
          </div>
        )
      },
      {
        accessorKey: "safetyRecord",
        header: "Safety",
        cell: ({ row }) => getSafetyBadge(row.original.safetyRecord)
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Details</DropdownMenuItem>
              <DropdownMenuItem>Edit Subcontractor</DropdownMenuItem>
              <DropdownMenuItem>View Projects</DropdownMenuItem>
              <DropdownMenuItem>Payment History</DropdownMenuItem>
              <DropdownMenuItem>Performance Report</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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

  // Performance metrics
  const totalSubcontractors = data.length;
  const activeSubcontractors = data.filter(s => s.isActive).length;
  const avgRating = data.reduce((sum, s) => sum + s.rating, 0) / data.length;
  const totalContractValue = data.reduce((sum, s) => sum + s.totalValue, 0);
  const totalPendingPayments = data.reduce((sum, s) => sum + s.pendingPayments, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Subcontractor Management</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Subcontractor
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Subcontractors</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSubcontractors}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">{activeSubcontractors} active</span>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(avgRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contract Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalContractValue)}</div>
            <p className="text-xs text-muted-foreground">
              Total active contracts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency(totalPendingPayments)}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Subcontractors Table */}
      <Card>
        <CardHeader>
          <CardTitle>Subcontractors</CardTitle>
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Search subcontractors..."
              value={globalFilter ?? ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="max-w-sm"
            />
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
                      className={!row.original.isActive ? "opacity-60" : ""}>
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
                      No subcontractors found.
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
    </div>
  );
}
