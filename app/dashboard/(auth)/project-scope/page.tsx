"use client";

import React from "react";
import { useUser, canViewPrices, canViewSubcontractors } from "@/contexts/user-context";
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
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Eye, EyeOff, Download, Plus, Settings, TrendingUp, TrendingDown, Search, Filter, X, Building, Wrench, Zap, Cog, ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

// Using real user context now

// Generate simple scope ID (no project initials needed since we're in project context)
const generateScopeId = (projectName: string, itemId: number): string => {
  return itemId.toString().padStart(3, '0');
};

// Mock project scope data
const projectScope = [
  {
    id: 1,
    category: "Construction",
    item: "Excavation & Site Preparation",
    quantity: "2,500",
    unit: "cu.yd",
    progress: 100,
    status: "completed",
    costPrice: 45000,
    salesPrice: 67500,
    profitMargin: 22500,
    subcontractor: "EarthWorks LLC",
    initialCost: 42000,
    actualCost: 45000,
    costVariance: 3000,
    costVariancePercentage: 7.14
  },
  {
    id: 2,
    category: "Construction",
    item: "Concrete Foundation",
    quantity: "850",
    unit: "cu.yd",
    progress: 85,
    status: "in-progress",
    costPrice: 125000,
    salesPrice: 187500,
    profitMargin: 62500,
    subcontractor: "Concrete Masters Inc",
    initialCost: 120000,
    actualCost: 125000,
    costVariance: 5000,
    costVariancePercentage: 4.17
  },
  {
    id: 3,
    category: "Construction", 
    item: "Steel Frame Structure",
    quantity: "45",
    unit: "tons",
    progress: 60,
    status: "in-progress",
    costPrice: 180000,
    salesPrice: 270000,
    profitMargin: 90000,
    subcontractor: "SteelTech Construction",
    initialCost: 175000,
    actualCost: 165000,
    costVariance: -10000,
    costVariancePercentage: -5.71
  },
  {
    id: 4,
    category: "Millwork",
    item: "Custom Cabinets & Trim",
    quantity: "12,000",
    unit: "sq.ft",
    progress: 0,
    status: "pending",
    costPrice: 85000,
    salesPrice: 127500,
    profitMargin: 42500,
    subcontractor: "Premier Woodworks Co",
    initialCost: 85000,
    actualCost: 85000,
    costVariance: 0,
    costVariancePercentage: 0
  },
  {
    id: 5,
    category: "Electrical",
    item: "Electrical Installation",
    quantity: "1",
    unit: "lump sum",
    progress: 25,
    status: "in-progress",
    costPrice: 95000,
    salesPrice: 142500,
    profitMargin: 47500,
    subcontractor: "PowerFlow Electric",
    initialCost: 90000,
    actualCost: 98000,
    costVariance: 8000,
    costVariancePercentage: 8.89
  },
  {
    id: 6,
    category: "Mechanical",
    item: "HVAC System Installation",
    quantity: "1",
    unit: "lump sum",
    progress: 40,
    status: "in-progress",
    costPrice: 75000,
    salesPrice: 112500,
    profitMargin: 37500,
    subcontractor: "Climate Control Systems",
    initialCost: 72000,
    actualCost: 75000,
    costVariance: 3000,
    costVariancePercentage: 4.17
  }
];

// Role-based visibility using context

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-500';
    case 'in-progress':
      return 'bg-blue-500';
    case 'pending':
      return 'bg-gray-400';
    default:
      return 'bg-gray-400';
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
    case 'in-progress':
      return <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>;
    case 'pending':
      return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>;
    default:
      return <Badge>Unknown</Badge>;
  }
};

const getCategoryBadge = (category: string) => {
  const categoryConfig = {
    'Construction': {
      icon: Building,
      className: 'bg-blue-100 text-blue-800 border-blue-300'
    },
    'Millwork': {
      icon: Wrench,
      className: 'bg-orange-100 text-orange-800 border-orange-300'
    },
    'Electrical': {
      icon: Zap,
      className: 'bg-yellow-100 text-yellow-800 border-yellow-300'
    },
    'Mechanical': {
      icon: Cog,
      className: 'bg-purple-100 text-purple-800 border-purple-300'
    }
  };

  const config = categoryConfig[category as keyof typeof categoryConfig];
  if (!config) return <Badge variant="outline">{category}</Badge>;

  const IconComponent = config.icon;
  return (
    <Badge className={`flex items-center gap-1 ${config.className}`}>
      <IconComponent className="h-3 w-3" />
      {category}
    </Badge>
  );
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(amount);
};

export default function ProjectScopePage() {
  const [showPriceTooltip, setShowPriceTooltip] = React.useState(false);
  const { currentUser, currentProject } = useUser();
  
  const userRole = currentUser.role;
  const isClient = userRole === 'client';
  const userCanViewPrices = canViewPrices(userRole);
  const userCanViewSubcontractors = canViewSubcontractors(userRole);

  // Search and filter states
  const [searchTerm, setSearchTerm] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const [statusFilter, setStatusFilter] = React.useState("all");
  
  // Sorting state
  const [sortColumn, setSortColumn] = React.useState<string | null>('scopeId');
  const [sortDirection, setSortDirection] = React.useState<'asc' | 'desc'>('asc');

  // Handle column sort
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  // Sort function
  const sortData = (data: typeof projectScope) => {
    if (!sortColumn) return data;

    return [...data].sort((a, b) => {
      let aVal: any;
      let bVal: any;

      switch (sortColumn) {
        case 'scopeId':
          aVal = generateScopeId(currentProject?.name || '', a.id);
          bVal = generateScopeId(currentProject?.name || '', b.id);
          break;
        case 'category':
          aVal = a.category;
          bVal = b.category;
          break;
        case 'item':
          aVal = a.item;
          bVal = b.item;
          break;
        case 'quantity':
          aVal = parseFloat(a.quantity.replace(/,/g, ''));
          bVal = parseFloat(b.quantity.replace(/,/g, ''));
          break;
        case 'progress':
          aVal = a.progress;
          bVal = b.progress;
          break;
        case 'status':
          // Custom order: completed > in-progress > pending
          const statusOrder = { 'completed': 3, 'in-progress': 2, 'pending': 1 };
          aVal = statusOrder[a.status as keyof typeof statusOrder] || 0;
          bVal = statusOrder[b.status as keyof typeof statusOrder] || 0;
          break;
        case 'cost':
          aVal = a.costPrice;
          bVal = b.costPrice;
          break;
        case 'price':
          aVal = a.salesPrice;
          bVal = b.salesPrice;
          break;
        case 'profit':
          aVal = a.profitMargin;
          bVal = b.profitMargin;
          break;
        case 'costVariance':
          aVal = a.costVariance;
          bVal = b.costVariance;
          break;
        case 'costVariancePercentage':
          aVal = a.costVariancePercentage;
          bVal = b.costVariancePercentage;
          break;
        default:
          return 0;
      }

      if (typeof aVal === 'string' && typeof bVal === 'string') {
        const result = aVal.localeCompare(bVal);
        return sortDirection === 'asc' ? result : -result;
      } else {
        const result = aVal - bVal;
        return sortDirection === 'asc' ? result : -result;
      }
    });
  };

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = React.useState({
    scopeId: true,
    category: true,
    item: true,
    quantity: true,
    unit: true,
    progress: true,
    status: true,
    subcontractor: userCanViewSubcontractors,
    cost: true,
    price: true,
    profit: true,
    costVariance: true,
    costVariancePercentage: true
  });
  
  // Filter and sort project scope based on search, filters, and sorting
  const filteredScope = React.useMemo(() => {
    const filtered = projectScope.filter(item => {
      const scopeId = generateScopeId(currentProject?.name || '', item.id);
      
      // Search filter - include scope ID
      const matchesSearch = searchTerm === "" || 
        item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scopeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (userCanViewSubcontractors && item.subcontractor.toLowerCase().includes(searchTerm.toLowerCase()));
      
      // Category filter
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      
      // Status filter
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Apply sorting
    return sortData(filtered);
  }, [searchTerm, categoryFilter, statusFilter, userCanViewSubcontractors, sortColumn, sortDirection, currentProject]);

  // Calculate totals (only if user can view prices) - use filtered data
  const totals = userCanViewPrices ? {
    totalCost: filteredScope.reduce((sum, item) => sum + item.costPrice, 0),
    totalSales: filteredScope.reduce((sum, item) => sum + item.salesPrice, 0),
    totalProfit: filteredScope.reduce((sum, item) => sum + item.profitMargin, 0),
    totalVariance: filteredScope.reduce((sum, item) => sum + item.costVariance, 0),
    totalInitialCost: filteredScope.reduce((sum, item) => sum + item.initialCost, 0)
  } : null;

  // Get sort icon for column
  const getSortIcon = (column: string) => {
    if (sortColumn !== column) {
      return <ChevronsUpDown className="h-4 w-4 text-muted-foreground/50" />;
    }
    return sortDirection === 'asc' 
      ? <ChevronUp className="h-4 w-4 text-foreground" />
      : <ChevronDown className="h-4 w-4 text-foreground" />;
  };



  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("all");
    setStatusFilter("all");
  };

  // Count active filters
  const activeFiltersCount = [searchTerm, categoryFilter !== "all", statusFilter !== "all"].filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Project Scope</h1>
          <p className="text-muted-foreground">
            {currentProject?.name || 'No project selected'} - Detailed scope breakdown
          </p>
          {isClient && (
            <div className="flex items-center gap-2 mt-2">
              <EyeOff className="h-4 w-4 text-amber-500" />
              <span className="text-sm text-amber-600">Client view - Financial details hidden</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuCheckboxItem
                checked={visibleColumns.scopeId}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, scopeId: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Scope ID
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.category}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, category: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Category
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.item}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, item: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Item Description
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.quantity}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, quantity: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Quantity
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.unit}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, unit: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Unit
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.progress}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, progress: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Progress
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={visibleColumns.status}
                onCheckedChange={(checked) =>
                  setVisibleColumns(prev => ({ ...prev, status: checked || false }))
                }
                onSelect={(e) => e.preventDefault()}
              >
                Status
              </DropdownMenuCheckboxItem>
              {userCanViewSubcontractors && (
                <DropdownMenuCheckboxItem
                  checked={visibleColumns.subcontractor}
                  onCheckedChange={(checked) =>
                    setVisibleColumns(prev => ({ ...prev, subcontractor: checked || false }))
                  }
                  onSelect={(e) => e.preventDefault()}
                >
                  Subcontractor
                </DropdownMenuCheckboxItem>
              )}
              {userCanViewPrices && (
                <>
                  <DropdownMenuCheckboxItem
                    checked={visibleColumns.cost}
                    onCheckedChange={(checked) =>
                      setVisibleColumns(prev => ({ ...prev, cost: checked || false }))
                    }
                    onSelect={(e) => e.preventDefault()}
                  >
                    Cost
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={visibleColumns.price}
                    onCheckedChange={(checked) =>
                      setVisibleColumns(prev => ({ ...prev, price: checked || false }))
                    }
                    onSelect={(e) => e.preventDefault()}
                  >
                    Price
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={visibleColumns.profit}
                    onCheckedChange={(checked) =>
                      setVisibleColumns(prev => ({ ...prev, profit: checked || false }))
                    }
                    onSelect={(e) => e.preventDefault()}
                  >
                    Profit
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={visibleColumns.costVariance}
                    onCheckedChange={(checked) =>
                      setVisibleColumns(prev => ({ ...prev, costVariance: checked || false }))
                    }
                    onSelect={(e) => e.preventDefault()}
                  >
                    Cost Variance
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={visibleColumns.costVariancePercentage}
                    onCheckedChange={(checked) =>
                      setVisibleColumns(prev => ({ ...prev, costVariancePercentage: checked || false }))
                    }
                    onSelect={(e) => e.preventDefault()}
                  >
                    Variance %
                  </DropdownMenuCheckboxItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          {!isClient && (
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          )}
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-center gap-3 flex-wrap">
          {/* Search Input */}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search scope items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Category Filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Construction">Construction</SelectItem>
              <SelectItem value="Millwork">Millwork</SelectItem>
              <SelectItem value="Electrical">Electrical</SelectItem>
              <SelectItem value="Mechanical">Mechanical</SelectItem>
            </SelectContent>
          </Select>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>

        </div>

        {/* Filter Controls - Always visible to prevent layout shift */}
        <div className="flex items-center gap-2">
          <Badge 
            variant={activeFiltersCount > 0 ? "secondary" : "outline"} 
            className={`text-xs ${activeFiltersCount === 0 ? 'opacity-40' : ''}`}
          >
            {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''}
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={clearFilters}
            disabled={activeFiltersCount === 0}
            className={activeFiltersCount === 0 ? 'opacity-50' : ''}
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        </div>
      </div>

      {/* Compact Summary Bar */}
      <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Items:</span>
            <span className="font-semibold">{filteredScope.length}</span>
            {filteredScope.length !== projectScope.length && (
              <span className="text-xs text-muted-foreground">of {projectScope.length}</span>
            )}
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Status:</span>
            <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
              Completed: {filteredScope.filter(item => item.status === 'completed').length}
            </Badge>
            <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
              In Progress: {filteredScope.filter(item => item.status === 'in-progress').length}
            </Badge>
            <Badge variant="outline" className="text-xs bg-gray-50 text-gray-700 border-gray-200">
              Pending: {filteredScope.filter(item => item.status === 'pending').length}
            </Badge>
          </div>
        </div>
        {userCanViewPrices && totals && (
          <>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Total Value:</span>
              <span className="font-bold text-green-600">{formatCurrency(totals.totalSales)}</span>
            </div>
          </>
        )}
      </div>

      {/* Scope Items Table */}
      <Card>
        <CardHeader>
          <CardTitle>Scope Items</CardTitle>
          <CardDescription>
            Detailed breakdown of project scope items and their current status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader className="bg-muted/50 border-b-2">
              <TableRow>
                {visibleColumns.scopeId && (
                  <TableHead className="font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer"
                      onClick={() => handleSort('scopeId')}
                    >
                      Scope ID
                      {getSortIcon('scopeId')}
                    </button>
                  </TableHead>
                )}
                {visibleColumns.category && (
                  <TableHead className="font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer"
                      onClick={() => handleSort('category')}
                    >
                      Category
                      {getSortIcon('category')}
                    </button>
                  </TableHead>
                )}
                {visibleColumns.item && (
                  <TableHead className="font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer"
                      onClick={() => handleSort('item')}
                    >
                      Item Description
                      {getSortIcon('item')}
                    </button>
                  </TableHead>
                )}
                {visibleColumns.quantity && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('quantity')}
                    >
                      Quantity
                      {getSortIcon('quantity')}
                    </button>
                  </TableHead>
                )}
                {visibleColumns.unit && (
                  <TableHead className="font-semibold text-foreground">Unit</TableHead>
                )}
                {visibleColumns.progress && (
                  <TableHead className="font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer"
                      onClick={() => handleSort('progress')}
                    >
                      Progress
                      {getSortIcon('progress')}
                    </button>
                  </TableHead>
                )}
                {visibleColumns.status && (
                  <TableHead className="font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer"
                      onClick={() => handleSort('status')}
                    >
                      Status
                      {getSortIcon('status')}
                    </button>
                  </TableHead>
                )}
                {userCanViewSubcontractors && visibleColumns.subcontractor && (
                  <TableHead className="font-semibold text-foreground">Subcontractor</TableHead>
                )}
                {userCanViewPrices && visibleColumns.cost && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('cost')}
                    >
                      Cost
                      {getSortIcon('cost')}
                    </button>
                  </TableHead>
                )}
                {userCanViewPrices && visibleColumns.price && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('price')}
                    >
                      Price
                      {getSortIcon('price')}
                    </button>
                  </TableHead>
                )}
                {userCanViewPrices && visibleColumns.profit && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('profit')}
                    >
                      Profit
                      {getSortIcon('profit')}
                    </button>
                  </TableHead>
                )}
                {userCanViewPrices && visibleColumns.costVariance && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('costVariance')}
                    >
                      Cost Variance
                      {getSortIcon('costVariance')}
                    </button>
                  </TableHead>
                )}
                {userCanViewPrices && visibleColumns.costVariancePercentage && (
                  <TableHead className="text-right font-semibold text-foreground">
                    <button 
                      className="flex items-center gap-1 hover:text-foreground/80 cursor-pointer ml-auto"
                      onClick={() => handleSort('costVariancePercentage')}
                    >
                      Variance %
                      {getSortIcon('costVariancePercentage')}
                    </button>
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredScope.map((item) => (
                <TableRow key={item.id}>
                  {visibleColumns.scopeId && (
                    <TableCell className="font-medium">
                      <Badge variant="outline" className="font-mono text-xs">
                        {generateScopeId(currentProject?.name || '', item.id)}
                      </Badge>
                    </TableCell>
                  )}
                  {visibleColumns.category && <TableCell className="font-medium">{getCategoryBadge(item.category)}</TableCell>}
                  {visibleColumns.item && <TableCell>{item.item}</TableCell>}
                  {visibleColumns.quantity && <TableCell className="text-right">{item.quantity}</TableCell>}
                  {visibleColumns.unit && <TableCell>{item.unit}</TableCell>}
                  {visibleColumns.progress && <TableCell className="w-32">
                    <div className="flex items-center gap-2">
                      <Progress value={item.progress} className="flex-1" />
                      <span className="text-sm text-muted-foreground min-w-10">
                        {item.progress}%
                      </span>
                    </div>
                  </TableCell>}
                  {visibleColumns.status && <TableCell>
                    {getStatusBadge(item.status)}
                  </TableCell>}
                  {userCanViewSubcontractors && visibleColumns.subcontractor && <TableCell>
                    <Badge variant="outline" className="text-xs">{item.subcontractor}</Badge>
                  </TableCell>}
                  {userCanViewPrices && visibleColumns.cost && (
                    <TableCell className="text-right font-mono">
                      {formatCurrency(item.costPrice)}
                    </TableCell>
                  )}
                  {userCanViewPrices && visibleColumns.price && (
                    <TableCell className="text-right font-mono font-semibold">
                      {formatCurrency(item.salesPrice)}
                    </TableCell>
                  )}
                  {userCanViewPrices && visibleColumns.profit && (
                    <TableCell className="text-right font-mono text-green-600">
                      {formatCurrency(item.profitMargin)}
                    </TableCell>
                  )}
                  {userCanViewPrices && visibleColumns.costVariance && (
                    <TableCell className="text-right font-mono">
                      <div className={`flex items-center justify-end gap-1 ${
                        item.costVariance > 0 ? 'text-red-600' : item.costVariance < 0 ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {item.costVariance > 0 && <TrendingUp className="h-3 w-3" />}
                        {item.costVariance < 0 && <TrendingDown className="h-3 w-3" />}
                        {formatCurrency(Math.abs(item.costVariance))}
                      </div>
                    </TableCell>
                  )}
                  {userCanViewPrices && visibleColumns.costVariancePercentage && (
                    <TableCell className="text-right font-mono">
                      <div className={`${
                        item.costVariancePercentage > 0 ? 'text-red-600' : item.costVariancePercentage < 0 ? 'text-green-600' : 'text-gray-600'
                      }`}>
                        {item.costVariancePercentage > 0 ? '+' : ''}{item.costVariancePercentage.toFixed(1)}%
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
              
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Compact Financial Summary Bar */}
      {userCanViewPrices && totals && (
        <div className="flex flex-wrap items-center gap-4 p-4 bg-muted/30 rounded-lg border">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Financial Summary:</span>
            {filteredScope.length !== projectScope.length && (
              <Badge variant="outline" className="text-xs">
                {filteredScope.length} of {projectScope.length} items
              </Badge>
            )}
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Cost:</span>
            <Badge variant="outline" className="font-mono">
              {formatCurrency(totals.totalCost)}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Price:</span>
            <Badge variant="outline" className="font-mono font-semibold">
              {formatCurrency(totals.totalSales)}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Profit:</span>
            <Badge className="bg-green-50 text-green-700 border-green-200 font-mono">
              {formatCurrency(totals.totalProfit)} 
              ({totals.totalSales > 0 ? ((totals.totalProfit / totals.totalSales) * 100).toFixed(1) : 0}%)
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Variance:</span>
            <Badge className={`font-mono flex items-center gap-1 ${
              totals.totalVariance >= 0 
                ? 'bg-red-50 text-red-700 border-red-200' 
                : 'bg-green-50 text-green-700 border-green-200'
            }`}>
              {totals.totalVariance > 0 && <TrendingUp className="h-3 w-3" />}
              {totals.totalVariance < 0 && <TrendingDown className="h-3 w-3" />}
              {totals.totalVariance >= 0 ? '+' : ''}{formatCurrency(totals.totalVariance)}
            </Badge>
          </div>
        </div>
      )}

      {/* Role-based Information */}
      {isClient && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle className="text-amber-800 flex items-center gap-2">
              <EyeOff className="h-5 w-5" />
              Client View Notice
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-amber-700">
              You are viewing this project scope as a client. Financial details such as costs, 
              pricing, and profit margins are not visible. For detailed pricing information, 
              please contact your project manager.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}