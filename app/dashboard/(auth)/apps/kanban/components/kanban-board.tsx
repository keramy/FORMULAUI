"use client";

import * as React from "react";
import {
  GripVertical,
  Paperclip,
  MessageSquare,
  PlusCircleIcon,
  Search,
  CheckIcon,
  SlidersHorizontalIcon,
  SearchIcon,
  ChevronRight,
  ChevronDown,
  Building
} from "lucide-react";
import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import * as Kanban from "@/components/ui/kanban";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

import AddAssigne from "./add-assigne";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high" | "critical";
  assignee?: string;
  dueDate?: string;
  progress: number;
  attachments?: number;
  comments?: number;
  users: TaskUser[];
  parentTaskId?: string;
  subtasks?: Task[];
  project?: string;
  trade?: string;
  location?: string;
}

interface TaskUser {
  name: string;
  src: string;
  alt?: string;
  fallback?: string;
}

export default function KanbanBoard() {
  const [columns, setColumns] = React.useState<Record<string, Task[]>>({
    todo: [
      {
        id: "1",
        title: "Foundation Excavation",
        description: "Complete site excavation and preparation for concrete foundation work.",
        priority: "high",
        assignee: "Mike Chen",
        dueDate: "2024-09-20",
        project: "Downtown Office",
        trade: "Excavation",
        location: "Site A - North Section",
        users: [
          {
            name: "Mike",
            src: "https://bundui-images.netlify.app/avatars/01.png",
            alt: "Mike Avatar",
            fallback: "MC"
          },
          {
            name: "Tony",
            src: "https://bundui-images.netlify.app/avatars/02.png", 
            alt: "Tony Avatar",
            fallback: "TR"
          }
        ],
        progress: 25,
        attachments: 3,
        comments: 2,
        subtasks: [
          {
            id: "1-1",
            title: "Mark utility lines",
            description: "Identify and mark all underground utilities",
            priority: "critical",
            assignee: "Tony Rivera",
            dueDate: "2024-09-18",
            project: "Downtown Office",
            trade: "Excavation",
            location: "Site A - North Section",
            parentTaskId: "1",
            users: [
              {
                name: "Tony",
                src: "https://bundui-images.netlify.app/avatars/02.png",
                alt: "Tony Avatar",
                fallback: "TR"
              }
            ],
            progress: 100,
            attachments: 1,
            comments: 0
          },
          {
            id: "1-2", 
            title: "Excavate to grade",
            description: "Remove soil to required foundation depth",
            priority: "high",
            assignee: "Mike Chen",
            dueDate: "2024-09-19",
            project: "Downtown Office",
            trade: "Excavation",
            location: "Site A - North Section",
            parentTaskId: "1",
            users: [
              {
                name: "Mike",
                src: "https://bundui-images.netlify.app/avatars/01.png",
                alt: "Mike Avatar",
                fallback: "MC"
              }
            ],
            progress: 0,
            attachments: 0,
            comments: 1
          }
        ]
      },
      {
        id: "2",
        title: "Steel Frame Installation", 
        description: "Install structural steel framework according to engineered drawings.",
        priority: "medium",
        assignee: "Sarah Rodriguez",
        dueDate: "2024-09-25",
        project: "Harbor Bridge",
        trade: "Steel Work",
        location: "Pier 2 - Main Span",
        users: [
          {
            name: "Sarah",
            src: "https://bundui-images.netlify.app/avatars/03.png",
            alt: "Sarah Avatar", 
            fallback: "SR"
          },
          {
            name: "Carlos",
            src: "https://bundui-images.netlify.app/avatars/04.png",
            alt: "Carlos Avatar",
            fallback: "CM"
          }
        ],
        progress: 0,
        attachments: 5,
        comments: 3
      }
    ],
    inProgress: [
      {
        id: "3",
        title: "Concrete Foundation Pour",
        description: "Pour concrete foundation after excavation and reinforcement completion.",
        priority: "high",
        assignee: "James Wilson",
        dueDate: "2024-09-18",
        project: "Downtown Office", 
        trade: "Concrete",
        location: "Site A - Foundation",
        users: [
          {
            name: "James",
            src: "https://bundui-images.netlify.app/avatars/05.png",
            alt: "James Avatar",
            fallback: "JW"
          },
          {
            name: "Maria",
            src: "https://bundui-images.netlify.app/avatars/06.png",
            alt: "Maria Avatar",
            fallback: "ML"
          }
        ],
        progress: 60,
        attachments: 4,
        comments: 8,
        subtasks: [
          {
            id: "3-1",
            title: "Install rebar",
            description: "Place reinforcing steel per structural drawings",
            priority: "high",
            assignee: "Maria Lopez",
            dueDate: "2024-09-17",
            project: "Downtown Office",
            trade: "Concrete",
            location: "Site A - Foundation", 
            parentTaskId: "3",
            users: [
              {
                name: "Maria",
                src: "https://bundui-images.netlify.app/avatars/06.png",
                alt: "Maria Avatar",
                fallback: "ML"
              }
            ],
            progress: 100,
            attachments: 2,
            comments: 1
          },
          {
            id: "3-2",
            title: "Pour concrete",
            description: "Pour concrete foundation in designated sections",
            priority: "high",
            assignee: "James Wilson",
            dueDate: "2024-09-18",
            project: "Downtown Office",
            trade: "Concrete",
            location: "Site A - Foundation",
            parentTaskId: "3", 
            users: [
              {
                name: "James",
                src: "https://bundui-images.netlify.app/avatars/05.png",
                alt: "James Avatar",
                fallback: "JW"
              }
            ],
            progress: 20,
            attachments: 1,
            comments: 3
          }
        ]
      },
      {
        id: "4",
        title: "Electrical Rough-in",
        description: "Install electrical conduit and wiring before drywall installation.",
        priority: "medium",
        assignee: "David Kim",
        dueDate: "2024-09-22",
        project: "Retail Complex",
        trade: "Electrical",
        location: "Building B - 2nd Floor",
        users: [
          {
            name: "David",
            src: "https://bundui-images.netlify.app/avatars/07.png",
            alt: "David Avatar",
            fallback: "DK"
          },
          {
            name: "Lisa",
            src: "https://bundui-images.netlify.app/avatars/08.png", 
            alt: "Lisa Avatar",
            fallback: "LT"
          }
        ],
        progress: 35,
        attachments: 2,
        comments: 4
      }
    ],
    review: [
      {
        id: "5",
        title: "HVAC System Installation",
        description: "Install heating, ventilation, and air conditioning systems.",
        priority: "medium",
        assignee: "Robert Taylor",
        dueDate: "2024-09-20",
        project: "Downtown Office",
        trade: "HVAC",
        location: "Rooftop - Mechanical Area",
        users: [
          {
            name: "Robert", 
            src: "https://bundui-images.netlify.app/avatars/09.png",
            alt: "Robert Avatar",
            fallback: "RT"
          },
          {
            name: "Amy",
            src: "https://bundui-images.netlify.app/avatars/10.png",
            alt: "Amy Avatar", 
            fallback: "AS"
          }
        ],
        progress: 80,
        attachments: 3,
        comments: 6
      }
    ],
    completed: [
      {
        id: "6",
        title: "Site Survey and Planning",
        description: "Complete topographical survey and establish construction site layout.",
        priority: "high",
        assignee: "Jennifer Martinez",
        dueDate: "2024-09-10",
        project: "Harbor Bridge",
        trade: "Survey",
        location: "Entire Site",
        users: [
          {
            name: "Jennifer",
            src: "https://bundui-images.netlify.app/avatars/11.png",
            alt: "Jennifer Avatar",
            fallback: "JM"
          },
          {
            name: "Kevin",
            src: "https://bundui-images.netlify.app/avatars/12.png",
            alt: "Kevin Avatar",
            fallback: "KL"
          }
        ],
        progress: 100,
        attachments: 8,
        comments: 12
      },
      {
        id: "7", 
        title: "Permit Acquisition",
        description: "Obtain all necessary construction permits from city authorities.",
        priority: "critical",
        assignee: "Patricia Brown",
        dueDate: "2024-09-05",
        project: "Retail Complex",
        trade: "Administration",
        location: "City Hall",
        users: [
          {
            name: "Patricia",
            src: "https://bundui-images.netlify.app/avatars/13.png",
            alt: "Patricia Avatar",
            fallback: "PB"
          }
        ],
        progress: 100,
        attachments: 15,
        comments: 8
      }
    ]
  });

  const [columnTitles, setColumnTitles] = React.useState<Record<string, string>>({
    todo: "To Do", 
    inProgress: "In Progress",
    review: "Review",
    completed: "Completed"
  });

  const [filteredColumns, setFilteredColumns] = React.useState(columns);
  const [filterStatus, setFilterStatus] = React.useState<string | null>(null);
  const [filterPriority, setFilterPriority] = React.useState<string | null>(null);
  const [filterUser, setFilterUser] = React.useState<string | null>(null);
  const [filterProject, setFilterProject] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [expandedTasks, setExpandedTasks] = React.useState<Set<string>>(new Set());

  const [isNewColumnModalOpen, setIsNewColumnModalOpen] = React.useState(false);
  const [newColumnTitle, setNewColumnTitle] = React.useState("");

  const getActiveFilters = () => {
    const filters = [];
    if (filterStatus) filters.push(filterStatus);
    if (filterPriority) filters.push(filterPriority);
    if (filterUser) filters.push(filterUser);
    if (filterProject) filters.push(filterProject);
    return filters;
  };

  const toggleTaskExpansion = (taskId: string) => {
    const newExpanded = new Set(expandedTasks);
    if (newExpanded.has(taskId)) {
      newExpanded.delete(taskId);
    } else {
      newExpanded.add(taskId);
    }
    setExpandedTasks(newExpanded);
  };

  const filterTasks = React.useCallback(() => {
    let filtered: Record<string, Task[]> = { ...columns };

    Object.keys(filtered).forEach((columnKey) => {
      filtered[columnKey] = columns[columnKey].filter((task) => {
        const searchMatch =
          searchQuery === "" ||
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
          task.assignee?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.project?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.trade?.toLowerCase().includes(searchQuery.toLowerCase());

        const statusMatch =
          !filterStatus ||
          (filterStatus === "completed"
            ? task.progress === 100
            : filterStatus === "inProgress"
              ? task.progress > 0 && task.progress < 100
              : filterStatus === "notStarted"
                ? task.progress === 0
                : true);

        const priorityMatch = !filterPriority || task.priority === filterPriority;
        const userMatch = !filterUser || task.users.some((user) => user.name === filterUser);
        const projectMatch = !filterProject || task.project === filterProject;

        return searchMatch && statusMatch && priorityMatch && userMatch && projectMatch;
      });
    });

    setFilteredColumns(filtered);
  }, [columns, searchQuery, filterStatus, filterPriority, filterUser, filterProject]);

  React.useEffect(() => {
    filterTasks();
  }, [filterTasks]);

  const FilterDropdown = () => {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <SlidersHorizontalIcon />
            <span className="hidden lg:inline">
              {getActiveFilters().length > 0 ? (
                <>Filters ({getActiveFilters().length})</>
              ) : (
                "Filters"
              )}
            </span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[240px] p-0" align="end">
          <Command>
            <CommandInput placeholder="Search filters..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>

              {/* Project Filters */}
              <CommandGroup heading="Project">
                {Array.from(
                  new Set(
                    Object.values(columns).flatMap((tasks) =>
                      tasks.map((task) => task.project).filter(Boolean)
                    )
                  )
                ).map((project) => (
                  <CommandItem
                    key={project}
                    onSelect={() => {
                      setFilterProject(project as string);
                      setOpen(false);
                    }}>
                    <Building className="mr-2 h-4 w-4" />
                    <span>{project}</span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              {/* Priority Filters */}
              <CommandGroup heading="Priority">
                <CommandItem
                  onSelect={() => {
                    setFilterPriority("critical");
                    setOpen(false);
                  }}>
                  <span>Critical</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setFilterPriority("high");
                    setOpen(false);
                  }}>
                  <span>High</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setFilterPriority("medium");
                    setOpen(false);
                  }}>
                  <span>Medium</span>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setFilterPriority("low");
                    setOpen(false);
                  }}>
                  <span>Low</span>
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              {/* User Filters */}
              <CommandGroup heading="Assigned To">
                {Array.from(
                  new Set(
                    Object.values(columns).flatMap((tasks) =>
                      tasks.flatMap((task) => task.users.map((user) => user.name))
                    )
                  )
                ).map((userName) => (
                  <CommandItem
                    key={userName}
                    onSelect={() => {
                      setFilterUser(userName);
                      setOpen(false);
                    }}>
                    <Avatar className="mr-2 h-5 w-5">
                      <AvatarImage
                        src={
                          Object.values(columns)
                            .flat()
                            .find((task) => task.users.some((user) => user.name === userName))
                            ?.users.find((user) => user.name === userName)?.src
                        }
                        alt={userName}
                      />
                      <AvatarFallback>{userName[0]}</AvatarFallback>
                    </Avatar>
                    <span>{userName}</span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              {/* Clear Filters */}
              <CommandGroup>
                <CommandItem
                  onSelect={() => {
                    setFilterStatus(null);
                    setFilterPriority(null);
                    setFilterUser(null);
                    setFilterProject(null);
                    setOpen(false);
                  }}
                  className="justify-center text-center">
                  Clear Filters
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  };

  function addColumn(title: string) {
    const id = `col-${Date.now()}`;
    setColumns((prev) => ({
      ...prev,
      [id]: []
    }));
    setColumnTitles((prev) => ({
      ...prev,
      [id]: title
    }));
    setNewColumnTitle("");
    setIsNewColumnModalOpen(false);
  }

  const TaskCard = ({ task, isSubtask = false }: { task: Task; isSubtask?: boolean }) => {
    const hasSubtasks = task.subtasks && task.subtasks.length > 0;
    const isExpanded = expandedTasks.has(task.id);

    const getPriorityColor = (priority: string) => {
      switch (priority) {
        case 'critical': return 'bg-red-100 text-red-800 border-red-200';
        case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'; 
        case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'low': return 'bg-green-100 text-green-800 border-green-200';
        default: return 'bg-gray-100 text-gray-800 border-gray-200';
      }
    };

    return (
      <div className={cn("space-y-2", isSubtask && "ml-6 border-l-2 border-gray-200 pl-4")}>
        <Card className={cn("border-0", isSubtask && "bg-gray-50")}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {hasSubtasks && !isSubtask && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleTaskExpansion(task.id);
                      }}>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </Button>
                  )}
                  <CardTitle className={cn("text-base font-semibold", isSubtask && "text-sm")}>
                    {task.title}
                  </CardTitle>
                </div>
                <CardDescription className="mt-1 text-sm">
                  {task.description}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-0">
            {/* Project and Trade Info */}
            <div className="flex flex-wrap gap-2 text-xs">
              {task.project && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <Building className="h-3 w-3" />
                  {task.project}
                </Badge>
              )}
              {task.trade && (
                <Badge variant="secondary" className="text-xs">
                  {task.trade}
                </Badge>
              )}
            </div>

            {/* Progress and Users */}
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2 overflow-hidden">
                {task.users.map((user, index) => (
                  <Avatar key={index} className="border-background border-2 h-6 w-6">
                    <AvatarImage src={user.src || "/placeholder.svg"} alt={user.alt} />
                    <AvatarFallback className="text-xs">{user.fallback}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-lg border p-1">
                <div className="relative size-4">
                  <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className="stroke-current text-gray-200 dark:text-neutral-700"
                      strokeWidth="2"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="16"
                      fill="none"
                      className={cn("stroke-current", {
                        "text-green-600": task.progress === 100,
                        "text-orange-500": task.progress > 50 && task.progress < 100,
                        "text-blue-500": task.progress > 0 && task.progress <= 50
                      })}
                      strokeWidth="2"
                      strokeDasharray={2 * Math.PI * 16}
                      strokeDashoffset={2 * Math.PI * 16 - (2 * Math.PI * 16 * task.progress) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className="text-xs">{task.progress}%</span>
              </div>
            </div>

            <Separator />

            {/* Priority and Attachments */}
            <div className="flex items-center justify-between">
              <Badge className={cn("capitalize text-xs", getPriorityColor(task.priority))}>
                {task.priority}
              </Badge>
              <div className="flex items-center gap-3">
                {task.location && (
                  <span className="text-xs text-muted-foreground truncate max-w-24">
                    {task.location}
                  </span>
                )}
                <div className="flex items-center gap-1">
                  <Paperclip className="h-3 w-3" />
                  <span className="text-xs">{task.attachments}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  <span className="text-xs">{task.comments}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subtasks */}
        {hasSubtasks && isExpanded && (
          <div className="space-y-2">
            {task.subtasks!.map((subtask) => (
              <TaskCard key={subtask.id} task={subtask} isSubtask={true} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight lg:text-2xl">Construction Tasks</h1>
        <div className="flex items-center space-x-2">
          <div className="flex -space-x-2 overflow-hidden">
            <Avatar className="border-background border-2">
              <AvatarImage src="https://bundui-images.netlify.app/avatars/05.png" alt="..." />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <Avatar className="border-background border-2">
              <AvatarImage src="https://bundui-images.netlify.app/avatars/04.png" alt="..." />
              <AvatarFallback>SR</AvatarFallback>
            </Avatar>
            <Avatar className="border-background border-2">
              <AvatarImage src="https://bundui-images.netlify.app/avatars/03.png" alt="..." />
              <AvatarFallback>JW</AvatarFallback>
            </Avatar>
            <Avatar className="border-background border-2">
              <AvatarFallback className="text-xs">+8</AvatarFallback>
            </Avatar>
          </div>
          <AddAssigne />
        </div>
      </div>

      <Tabs defaultValue="board" className="w-full">
        <div className="mb-2 flex justify-between gap-2">
          <TabsList>
            <TabsTrigger value="board">Board View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>

          <div className="flex gap-2">
            <div className="relative hidden w-auto lg:block">
              <SearchIcon className="absolute top-2.5 left-3 size-4 opacity-50" />
              <Input
                placeholder="Search tasks, projects, trades..."
                className="ps-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <FilterDropdown />

            <Dialog open={isNewColumnModalOpen} onOpenChange={setIsNewColumnModalOpen}>
              <DialogTrigger asChild>
                <Button>
                  <PlusCircleIcon />
                  <span className="hidden lg:inline">Add Column</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Column</DialogTitle>
                </DialogHeader>
                <div className="mt-4 flex gap-2">
                  <Input
                    id="name"
                    value={newColumnTitle}
                    onChange={(e) => setNewColumnTitle(e.target.value)}
                    className="col-span-3"
                    placeholder="Enter column name..."
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && newColumnTitle.trim()) {
                        addColumn(newColumnTitle.trim());
                      }
                    }}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!newColumnTitle.trim()}
                    onClick={() => addColumn(newColumnTitle.trim())}>
                    <CheckIcon />
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <TabsContent value="board">
          <Kanban.Root
            value={filteredColumns}
            onValueChange={setColumns}
            getItemValue={(item) => item.id}>
            <Kanban.Board className="flex w-full gap-4 overflow-x-auto pb-4">
              {Object.entries(filteredColumns).map(([columnValue, tasks]) => (
                <Kanban.Column
                  key={columnValue}
                  value={columnValue}
                  className="w-[380px] min-w-[380px]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{columnTitles[columnValue]}</span>
                      <Badge variant="outline">{tasks.length}</Badge>
                    </div>
                    <div className="flex">
                      <Kanban.ColumnHandle asChild>
                        <Button variant="ghost" size="icon">
                          <GripVertical className="h-4 w-4" />
                        </Button>
                      </Kanban.ColumnHandle>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <PlusCircleIcon />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Add Task</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>
                  {tasks.length > 0 ? (
                    <div className="flex flex-col gap-3 p-0.5">
                      {tasks.map((task) => (
                        <Kanban.Item key={task.id} value={task.id} asHandle asChild>
                          <TaskCard task={task} />
                        </Kanban.Item>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col justify-center gap-4 pt-4">
                      <div className="text-muted-foreground text-sm">No tasks in this column.</div>
                      <Button variant="outline">Add Task</Button>
                    </div>
                  )}
                </Kanban.Column>
              ))}
            </Kanban.Board>
            <Kanban.Overlay>
              <div className="bg-primary/10 size-full rounded-md" />
            </Kanban.Overlay>
          </Kanban.Root>
        </TabsContent>

        <TabsContent value="list">
          <div className="space-y-4">
            {Object.entries(filteredColumns).map(([columnValue, tasks]) => (
              <Card key={columnValue}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {columnTitles[columnValue]}
                    <Badge variant="outline">{tasks.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {tasks.length > 0 ? (
                      tasks.map((task) => <TaskCard key={task.id} task={task} />)
                    ) : (
                      <div className="text-center text-muted-foreground py-8">
                        No tasks in this status
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}