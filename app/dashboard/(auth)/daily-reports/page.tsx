"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  Cloud,
  Thermometer,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Edit,
  Trash2,
  Download,
  Eye,
  Copy,
  Save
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface DailyReportEntry {
  id: string;
  type: 'weather' | 'manpower' | 'activity' | 'material' | 'equipment' | 'safety' | 'delay' | 'note';
  category?: string;
  description: string;
  quantity?: number;
  unit?: string;
  location?: string;
  startTime?: string;
  endTime?: string;
  crew?: string;
  contractor?: string;
  notes?: string;
}

interface DailyReport {
  id: string;
  date: string;
  projectId: string;
  projectName: string;
  reportedBy: string;
  weather: {
    condition: string;
    temperature: number;
    humidity?: number;
    windSpeed?: number;
  };
  entries: DailyReportEntry[];
  totalManHours: number;
  status: 'draft' | 'submitted' | 'approved';
  createdAt: string;
  submittedAt?: string;
  approvedAt?: string;
}

// Sample data
const dailyReports: DailyReport[] = [
  {
    id: "dr-001",
    date: "2024-01-30",
    projectId: "proj-001",
    projectName: "Downtown Residential Tower",
    reportedBy: "Mike Torres",
    weather: {
      condition: "Partly Cloudy",
      temperature: 68,
      humidity: 45,
      windSpeed: 8
    },
    entries: [
      {
        id: "entry-1",
        type: "activity",
        category: "Concrete",
        description: "Concrete pour for foundation - East Wing",
        quantity: 45,
        unit: "cubic yards",
        location: "East Wing Foundation",
        startTime: "07:00",
        endTime: "11:30",
        crew: "Concrete Team A",
        contractor: "ABC Concrete Co."
      },
      {
        id: "entry-2",
        type: "manpower",
        description: "Concrete workers on-site",
        quantity: 8,
        unit: "workers",
        crew: "Concrete Team A",
        contractor: "ABC Concrete Co."
      },
      {
        id: "entry-3",
        type: "equipment",
        description: "Concrete pump truck operation",
        quantity: 1,
        unit: "truck",
        startTime: "07:00",
        endTime: "12:00",
        location: "East Wing"
      },
      {
        id: "entry-4",
        type: "safety",
        description: "Daily safety briefing conducted",
        crew: "All trades",
        startTime: "06:30",
        notes: "Discussed crane safety and fall protection"
      },
      {
        id: "entry-5",
        type: "delay",
        description: "Material delivery delayed",
        category: "Material",
        startTime: "09:00",
        endTime: "10:30",
        notes: "Rebar delivery 1.5 hours late due to traffic"
      }
    ],
    totalManHours: 64,
    status: "approved",
    createdAt: "2024-01-30T18:00:00Z",
    submittedAt: "2024-01-30T18:15:00Z",
    approvedAt: "2024-01-31T08:00:00Z"
  },
  {
    id: "dr-002",
    date: "2024-01-31",
    projectId: "proj-002",
    projectName: "Corporate Office Build-Out",
    reportedBy: "Sarah Johnson",
    weather: {
      condition: "Clear",
      temperature: 72,
      humidity: 40,
      windSpeed: 5
    },
    entries: [
      {
        id: "entry-6",
        type: "activity",
        category: "Electrical",
        description: "Rough electrical installation - 2nd floor",
        location: "2nd Floor Office Area",
        startTime: "08:00",
        endTime: "16:00",
        crew: "Electrical Team B",
        contractor: "XYZ Electric"
      },
      {
        id: "entry-7",
        type: "manpower",
        description: "Electricians on-site",
        quantity: 4,
        unit: "workers",
        crew: "Electrical Team B"
      },
      {
        id: "entry-8",
        type: "material",
        description: "Conduit and wire installed",
        quantity: 850,
        unit: "linear feet",
        location: "2nd Floor",
        contractor: "XYZ Electric"
      }
    ],
    totalManHours: 32,
    status: "submitted",
    createdAt: "2024-01-31T17:30:00Z",
    submittedAt: "2024-01-31T17:45:00Z"
  },
  {
    id: "dr-003",
    date: "2024-02-01",
    projectId: "proj-001",
    projectName: "Downtown Residential Tower",
    reportedBy: "Mike Torres",
    weather: {
      condition: "Light Rain",
      temperature: 55,
      humidity: 85,
      windSpeed: 12
    },
    entries: [
      {
        id: "entry-9",
        type: "weather",
        description: "Work suspended due to rain",
        startTime: "10:30",
        endTime: "14:00",
        notes: "All exterior work halted. Interior work continued."
      },
      {
        id: "entry-10",
        type: "activity",
        category: "Drywall",
        description: "Interior drywall installation continued",
        location: "Units 8A-12A",
        startTime: "08:00",
        endTime: "16:00",
        crew: "Drywall Team",
        contractor: "Interior Specialists"
      }
    ],
    totalManHours: 42,
    status: "draft",
    createdAt: "2024-02-01T16:00:00Z"
  }
];

const entryTypes = [
  { value: 'weather', label: 'Weather Event', icon: Cloud },
  { value: 'manpower', label: 'Manpower', icon: Users },
  { value: 'activity', label: 'Work Activity', icon: Clock },
  { value: 'material', label: 'Material Usage', icon: FileText },
  { value: 'equipment', label: 'Equipment', icon: FileText },
  { value: 'safety', label: 'Safety Item', icon: AlertTriangle },
  { value: 'delay', label: 'Delay/Issue', icon: AlertTriangle },
  { value: 'note', label: 'General Note', icon: FileText }
];

const statusColors = {
  draft: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
  submitted: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  approved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
};

export default function DailyReportsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedReport, setSelectedReport] = useState<DailyReport | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [currentReport, setCurrentReport] = useState<DailyReport | null>(null);

  const filteredReports = dailyReports.filter(report => {
    const matchesSearch = report.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.reportedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const ReportEditor = () => {
    const [reportData, setReportData] = useState<DailyReport>(
      currentReport || {
        id: "",
        date: format(new Date(), "yyyy-MM-dd"),
        projectId: "proj-001",
        projectName: "Downtown Residential Tower",
        reportedBy: "Current User",
        weather: {
          condition: "Clear",
          temperature: 70,
          humidity: 50,
          windSpeed: 5
        },
        entries: [],
        totalManHours: 0,
        status: "draft",
        createdAt: new Date().toISOString()
      }
    );

    const [newEntry, setNewEntry] = useState<DailyReportEntry>({
      id: "",
      type: 'activity',
      description: "",
      quantity: undefined,
      unit: "",
      location: "",
      startTime: "",
      endTime: "",
      crew: "",
      contractor: "",
      notes: ""
    });

    const addEntry = () => {
      if (!newEntry.description) return;

      const entry: DailyReportEntry = {
        ...newEntry,
        id: `entry-${Date.now()}`
      };

      setReportData(prev => ({
        ...prev,
        entries: [...prev.entries, entry]
      }));

      // Reset form
      setNewEntry({
        id: "",
        type: 'activity',
        description: "",
        quantity: undefined,
        unit: "",
        location: "",
        startTime: "",
        endTime: "",
        crew: "",
        contractor: "",
        notes: ""
      });
    };

    const removeEntry = (entryId: string) => {
      setReportData(prev => ({
        ...prev,
        entries: prev.entries.filter(e => e.id !== entryId)
      }));
    };

    const getEntryIcon = (type: string) => {
      const entryType = entryTypes.find(t => t.value === type);
      const IconComponent = entryType?.icon || FileText;
      return <IconComponent className="w-4 h-4" />;
    };

    return (
      <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Daily Report - {format(new Date(reportData.date), "MMMM d, yyyy")}
            </DialogTitle>
            <DialogDescription>
              Create and manage daily construction reports with line-by-line entries
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-hidden">
            <Tabs defaultValue="entries" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="entries">Report Entries</TabsTrigger>
                <TabsTrigger value="weather">Weather & Info</TabsTrigger>
                <TabsTrigger value="preview">Preview & Submit</TabsTrigger>
              </TabsList>

              <TabsContent value="entries" className="flex-1 overflow-hidden flex flex-col">
                <div className="space-y-4 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Entry Type</Label>
                      <Select 
                        value={newEntry.type} 
                        onValueChange={(value) => setNewEntry(prev => ({ ...prev, type: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select entry type" />
                        </SelectTrigger>
                        <SelectContent>
                          {entryTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center gap-2">
                                <type.icon className="w-4 h-4" />
                                {type.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Location</Label>
                      <Input
                        placeholder="e.g. 2nd Floor Office Area"
                        value={newEntry.location || ""}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Description *</Label>
                    <Textarea
                      placeholder="Describe the activity, event, or observation..."
                      value={newEntry.description}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, description: e.target.value }))}
                      rows={2}
                    />
                  </div>

                  {(newEntry.type === 'activity' || newEntry.type === 'material' || newEntry.type === 'manpower') && (
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label>Quantity</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={newEntry.quantity || ""}
                          onChange={(e) => setNewEntry(prev => ({ ...prev, quantity: e.target.value ? Number(e.target.value) : undefined }))}
                        />
                      </div>
                      <div>
                        <Label>Unit</Label>
                        <Input
                          placeholder="e.g. cubic yards, workers, hours"
                          value={newEntry.unit || ""}
                          onChange={(e) => setNewEntry(prev => ({ ...prev, unit: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>Crew/Contractor</Label>
                        <Input
                          placeholder="e.g. Concrete Team A"
                          value={newEntry.crew || ""}
                          onChange={(e) => setNewEntry(prev => ({ ...prev, crew: e.target.value }))}
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Start Time</Label>
                      <Input
                        type="time"
                        value={newEntry.startTime || ""}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, startTime: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label>End Time</Label>
                      <Input
                        type="time"
                        value={newEntry.endTime || ""}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, endTime: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Additional Notes</Label>
                    <Textarea
                      placeholder="Additional details, issues, or observations..."
                      value={newEntry.notes || ""}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, notes: e.target.value }))}
                      rows={1}
                    />
                  </div>

                  <Button onClick={addEntry} disabled={!newEntry.description} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Entry
                  </Button>
                </div>

                <Separator className="my-4" />

                <div className="flex-1 overflow-hidden">
                  <h3 className="font-medium mb-2">Report Entries ({reportData.entries.length})</h3>
                  <ScrollArea className="h-full">
                    <div className="space-y-2">
                      {reportData.entries.map((entry, index) => (
                        <Card key={entry.id} className="p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                {getEntryIcon(entry.type)}
                                <Badge variant="outline" className="text-xs">
                                  {entryTypes.find(t => t.value === entry.type)?.label}
                                </Badge>
                                {entry.location && (
                                  <span className="text-xs text-muted-foreground">• {entry.location}</span>
                                )}
                                {entry.startTime && entry.endTime && (
                                  <span className="text-xs text-muted-foreground">
                                    • {entry.startTime} - {entry.endTime}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm mb-1">{entry.description}</p>
                              {(entry.quantity || entry.crew) && (
                                <div className="flex gap-4 text-xs text-muted-foreground">
                                  {entry.quantity && (
                                    <span>{entry.quantity} {entry.unit}</span>
                                  )}
                                  {entry.crew && <span>Crew: {entry.crew}</span>}
                                </div>
                              )}
                              {entry.notes && (
                                <p className="text-xs text-muted-foreground mt-1">Notes: {entry.notes}</p>
                              )}
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeEntry(entry.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </TabsContent>

              <TabsContent value="weather" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Project</Label>
                    <Select value={reportData.projectId} onValueChange={(value) => setReportData(prev => ({ ...prev, projectId: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="proj-001">Downtown Residential Tower</SelectItem>
                        <SelectItem value="proj-002">Corporate Office Build-Out</SelectItem>
                        <SelectItem value="proj-003">Westside Shopping Center</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Report Date</Label>
                    <Input
                      type="date"
                      value={reportData.date}
                      onChange={(e) => setReportData(prev => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                </div>

                <Separator />

                <h3 className="font-medium">Weather Conditions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Condition</Label>
                    <Select 
                      value={reportData.weather.condition} 
                      onValueChange={(value) => setReportData(prev => ({ 
                        ...prev, 
                        weather: { ...prev.weather, condition: value }
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Clear">Clear</SelectItem>
                        <SelectItem value="Partly Cloudy">Partly Cloudy</SelectItem>
                        <SelectItem value="Cloudy">Cloudy</SelectItem>
                        <SelectItem value="Light Rain">Light Rain</SelectItem>
                        <SelectItem value="Heavy Rain">Heavy Rain</SelectItem>
                        <SelectItem value="Snow">Snow</SelectItem>
                        <SelectItem value="Fog">Fog</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Temperature (°F)</Label>
                    <Input
                      type="number"
                      value={reportData.weather.temperature}
                      onChange={(e) => setReportData(prev => ({ 
                        ...prev, 
                        weather: { ...prev.weather, temperature: Number(e.target.value) }
                      }))}
                    />
                  </div>

                  <div>
                    <Label>Humidity (%)</Label>
                    <Input
                      type="number"
                      value={reportData.weather.humidity || ""}
                      onChange={(e) => setReportData(prev => ({ 
                        ...prev, 
                        weather: { ...prev.weather, humidity: e.target.value ? Number(e.target.value) : undefined }
                      }))}
                    />
                  </div>

                  <div>
                    <Label>Wind Speed (mph)</Label>
                    <Input
                      type="number"
                      value={reportData.weather.windSpeed || ""}
                      onChange={(e) => setReportData(prev => ({ 
                        ...prev, 
                        weather: { ...prev.weather, windSpeed: e.target.value ? Number(e.target.value) : undefined }
                      }))}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preview" className="space-y-4">
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">
                      Daily Report - {format(new Date(reportData.date), "MMMM d, yyyy")}
                    </h2>
                    <Badge className={statusColors[reportData.status]}>
                      {reportData.status.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                    <div>
                      <span className="font-medium">Project:</span> {reportData.projectName}
                    </div>
                    <div>
                      <span className="font-medium">Reported By:</span> {reportData.reportedBy}
                    </div>
                    <div>
                      <span className="font-medium">Weather:</span> {reportData.weather.condition}, {reportData.weather.temperature}°F
                    </div>
                  </div>

                  <ScrollArea className="h-64">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Type</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Details</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reportData.entries.map((entry) => (
                          <TableRow key={entry.id}>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getEntryIcon(entry.type)}
                                <span className="text-xs">{entryTypes.find(t => t.value === entry.type)?.label}</span>
                              </div>
                            </TableCell>
                            <TableCell className="max-w-xs">
                              <p className="line-clamp-2 text-sm">{entry.description}</p>
                            </TableCell>
                            <TableCell className="text-sm">{entry.location || '-'}</TableCell>
                            <TableCell className="text-sm">
                              {entry.startTime && entry.endTime 
                                ? `${entry.startTime}-${entry.endTime}` 
                                : entry.startTime || '-'
                              }
                            </TableCell>
                            <TableCell className="text-sm">
                              {entry.quantity && `${entry.quantity} ${entry.unit}`}
                              {entry.crew && ` • ${entry.crew}`}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </ScrollArea>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={() => {
                    setReportData(prev => ({ ...prev, status: 'draft' }));
                    setIsEditorOpen(false);
                  }}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button onClick={() => {
                    setReportData(prev => ({ ...prev, status: 'submitted', submittedAt: new Date().toISOString() }));
                    setIsEditorOpen(false);
                  }}>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Submit Report
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export PDF
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Daily Reports</h1>
          <p className="text-muted-foreground">
            Create and manage detailed daily construction reports
          </p>
        </div>
        <Button onClick={() => {
          setCurrentReport(null);
          setIsEditorOpen(true);
        }}>
          <Plus className="w-4 h-4 mr-2" />
          New Daily Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dailyReports.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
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
              {dailyReports.filter(r => r.status === 'submitted').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Awaiting review
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Man Hours</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dailyReports.reduce((sum, r) => sum + r.totalManHours, 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(dailyReports.reduce((sum, r) => sum + r.weather.temperature, 0) / dailyReports.length)}°F
            </div>
            <p className="text-xs text-muted-foreground">
              Average conditions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search daily reports..."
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
            <SelectItem value="approved">Approved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reports Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Reported By</TableHead>
                <TableHead>Weather</TableHead>
                <TableHead>Entries</TableHead>
                <TableHead>Man Hours</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">
                    {format(new Date(report.date), "MMM d, yyyy")}
                  </TableCell>
                  <TableCell>{report.projectName}</TableCell>
                  <TableCell>{report.reportedBy}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Cloud className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{report.weather.condition}</span>
                      <span className="text-xs text-muted-foreground">
                        {report.weather.temperature}°F
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{report.entries.length}</TableCell>
                  <TableCell>{report.totalManHours}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[report.status] + " capitalize"}>
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedReport(report)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => {
                        setCurrentReport(report);
                        setIsEditorOpen(true);
                      }}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Report Editor */}
      <ReportEditor />

      {/* View Report Dialog */}
      {selectedReport && (
        <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Daily Report - {format(new Date(selectedReport.date), "MMMM d, yyyy")}
              </DialogTitle>
              <DialogDescription>
                {selectedReport.projectName} • Reported by {selectedReport.reportedBy}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <span className="text-sm font-medium">Weather:</span>
                  <p className="text-sm text-muted-foreground">
                    {selectedReport.weather.condition}, {selectedReport.weather.temperature}°F
                    {selectedReport.weather.humidity && `, ${selectedReport.weather.humidity}% humidity`}
                  </p>
                </div>
                <div>
                  <span className="text-sm font-medium">Total Entries:</span>
                  <p className="text-sm text-muted-foreground">{selectedReport.entries.length}</p>
                </div>
                <div>
                  <span className="text-sm font-medium">Man Hours:</span>
                  <p className="text-sm text-muted-foreground">{selectedReport.totalManHours}</p>
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-3">Report Entries</h3>
                <div className="space-y-2">
                  {selectedReport.entries.map((entry, index) => (
                    <Card key={entry.id} className="p-3">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {entryTypes.find(t => t.value === entry.type)?.icon && 
                            React.createElement(entryTypes.find(t => t.value === entry.type)!.icon, { className: "w-4 h-4" })
                          }
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {entryTypes.find(t => t.value === entry.type)?.label}
                            </Badge>
                            {entry.location && (
                              <span className="text-xs text-muted-foreground">• {entry.location}</span>
                            )}
                            {entry.startTime && entry.endTime && (
                              <span className="text-xs text-muted-foreground">
                                • {entry.startTime} - {entry.endTime}
                              </span>
                            )}
                          </div>
                          <p className="text-sm mb-1">{entry.description}</p>
                          {(entry.quantity || entry.crew) && (
                            <div className="flex gap-4 text-xs text-muted-foreground">
                              {entry.quantity && (
                                <span>{entry.quantity} {entry.unit}</span>
                              )}
                              {entry.crew && <span>Crew: {entry.crew}</span>}
                              {entry.contractor && <span>Contractor: {entry.contractor}</span>}
                            </div>
                          )}
                          {entry.notes && (
                            <p className="text-xs text-muted-foreground mt-1">Notes: {entry.notes}</p>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setSelectedReport(null)}>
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