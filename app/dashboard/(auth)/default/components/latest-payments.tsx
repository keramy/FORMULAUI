"use client";

import * as React from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getFilteredRowModel,
  type RowSelectionState
} from "@tanstack/react-table";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  FileText,
  Eye,
  ChevronDown,
  Clock,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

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
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser, canViewPrices } from "@/contexts/user-context";

interface ChangeOrder {
  id: string;
  co_number: string;
  title: string;
  project: string;
  status: "draft" | "submitted" | "internal_review" | "client_review" | "approved" | "rejected";
  cost_impact: number;
  time_impact: number;
  created_at: string;
}

export function LatestPayments() {
  const { currentUser } = useUser();
  const canViewFinancials = canViewPrices(currentUser.role);
  const isClient = currentUser.role === 'client';
  const allData = React.useMemo<ChangeOrder[]>(
    () => [
      {
        id: "1",
        co_number: "CO-2024-001",
        title: "Additional electrical outlets",
        project: "Downtown Office",
        status: "submitted",
        cost_impact: 2500.00,
        time_impact: 3,
        created_at: "2024-01-15"
      },
      {
        id: "2", 
        co_number: "CO-2024-002",
        title: "Material upgrade - premium flooring",
        project: "Retail Complex",
        status: "internal_review",
        cost_impact: 8900.00,
        time_impact: 5,
        created_at: "2024-01-18"
      },
      {
        id: "3",
        co_number: "CO-2024-003",
        title: "HVAC system modification",
        project: "Harbor Bridge",
        status: "client_review",
        cost_impact: 12500.00,
        time_impact: 10,
        created_at: "2024-01-20"
      },
      {
        id: "4",
        co_number: "CO-2024-004", 
        title: "Additional security features",
        project: "Downtown Office",
        status: "approved",
        cost_impact: 4200.00,
        time_impact: 2,
        created_at: "2024-01-22"
      },
      {
        id: "5",
        co_number: "CO-2024-005",
        title: "Structural reinforcement",
        project: "Warehouse Renovation",
        status: "draft",
        cost_impact: 15000.00,
        time_impact: 14,
        created_at: "2024-01-25"
      },
      {
        id: "6",
        co_number: "CO-2024-006",
        title: "Landscaping additions",
        project: "Retail Complex",
        status: "rejected",
        cost_impact: 3200.00,
        time_impact: 7,
        created_at: "2024-01-28"
      }
    ],
    []
  );

  // Filter data based on user role
  const data = React.useMemo(() => {
    if (isClient) {
      // Clients can only see change orders that are in client_review or approved status
      // and from projects they have access to
      const userProjects = currentUser.projects.map(p => p.name);
      return allData.filter(co => 
        (co.status === 'client_review' || co.status === 'approved') &&
        userProjects.includes(co.project)
      );
    }
    return allData;
  }, [allData, isClient, currentUser.projects]);

  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState("");

  const handleBulkAction = (action: string) => {
    if (isClient) {
      alert("You don't have permission to perform bulk actions");
      return;
    }
    
    const selectedRows = table.getSelectedRowModel().rows;
    
    if (action === "approve") {
      alert(`Approving ${selectedRows.length} change orders`);
    } else if (action === "review") {
      alert(`Sending ${selectedRows.length} change orders for review`);
    } else if (action === "export") {
      alert(`Exporting ${selectedRows.length} change orders`);
    }
  };

  const columns = React.useMemo<ColumnDef<ChangeOrder>[]>(
    () => {
      const baseColumns: ColumnDef<ChangeOrder>[] = [];
      
      // Only show selection checkbox for non-client users
      if (!isClient) {
        baseColumns.push({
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
        });
      }
      
      // Add common columns
      baseColumns.push(
        {
          accessorKey: "co_number",
          header: "CO Number",
          cell: ({ row }) => (
            <div className="font-medium">{row.original.co_number}</div>
          )
        },
        {
          accessorKey: "title",
          header: "Description",
          cell: ({ row }) => (
            <div className="max-w-[200px] truncate" title={row.original.title}>
              {row.original.title}
            </div>
          )
        },
        {
          accessorKey: "project",
          header: "Project",
          cell: ({ row }) => (
            <Badge variant="outline">{row.original.project}</Badge>
          )
        }
      );
      
      // Only show cost impact for authorized users
      if (canViewFinancials) {
        baseColumns.push({
          accessorKey: "cost_impact",
          header: () => <div className="text-right">Cost Impact</div>,
          cell: ({ row }) => {
            const amount = row.original.cost_impact;
            const isPositive = amount > 0;
            return (
              <div className={`text-right font-medium ${isPositive ? 'text-red-600' : 'text-green-600'}`}>
                ${amount.toLocaleString()}
              </div>
            );
          }
        });
      }
      
      baseColumns.push(
        {
          accessorKey: "time_impact",
          header: () => <div className="text-center">Days</div>,
          cell: ({ row }) => (
            <div className="text-center">{row.original.time_impact}</div>
          )
        },
        {
          accessorKey: "status",
          header: "Status",
          cell: ({ row }) => {
            const status = row.original.status;
            
            const statusConfig = {
              draft: { label: "Draft", variant: "secondary" as const, icon: FileText },
              submitted: { label: "Submitted", variant: "default" as const, icon: Clock },
              internal_review: { label: "Internal Review", variant: "default" as const, icon: Eye },
              client_review: { label: "Client Review", variant: "outline" as const, icon: AlertTriangle },
              approved: { label: "Approved", variant: "default" as const, icon: CheckCircle },
              rejected: { label: "Rejected", variant: "destructive" as const, icon: AlertTriangle }
            };

            const config = statusConfig[status];
            const IconComponent = config.icon;

            return (
              <Badge variant={config.variant} className="flex items-center gap-1 w-fit">
                <IconComponent className="h-3 w-3" />
                {config.label}
              </Badge>
            );
          }
        }
      );
      
      // Only show actions for non-client users
      if (!isClient) {
        baseColumns.push({
          id: "actions",
          cell: ({ row }) => {
            return (
              <div className="text-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="size-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem>Edit change order</DropdownMenuItem>
                    <DropdownMenuItem>Download PDF</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            );
          }
        });
      }
      
      return baseColumns;
    },
    [isClient, canViewFinancials]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      rowSelection,
      globalFilter
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 8
      }
    }
  });

  const selectedRowsCount = Object.keys(rowSelection).length;
  const pendingCount = data.filter(co => ['submitted', 'internal_review', 'client_review'].includes(co.status)).length;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Change Orders
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {pendingCount} pending items requiring attention
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Filter change orders..."
            className="max-w-sm"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
          />

          {selectedRowsCount > 0 && !isClient && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions <Badge variant="outline">{selectedRowsCount} selected</Badge>
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleBulkAction("approve")}>
                  <CheckCircle />
                  Approve selected
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleBulkAction("review")}>
                  <Eye />
                  Send for review
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleBulkAction("export")}>
                  <FileText />
                  Export selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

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
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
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
                    No change orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-sm">
            {selectedRowsCount} of {data.length} row(s) selected.
          </p>
          <div className="space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}