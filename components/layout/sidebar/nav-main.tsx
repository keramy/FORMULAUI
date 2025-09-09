"use client";

import React from "react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar
} from "@/components/ui/sidebar";
import { useUser, hasAccess, shouldShowItem, type UserRole } from "@/contexts/user-context";
import {
  ArchiveRestoreIcon,
  BadgeDollarSignIcon,
  Building2Icon,
  CalendarIcon,
  ChartBarDecreasingIcon,
  ChartPieIcon,
  ChevronRight,
  ClipboardCheckIcon,
  ClipboardMinusIcon,
  ComponentIcon,
  FingerprintIcon,
  FolderDotIcon,
  FolderIcon,
  MailIcon,
  MessageSquareIcon,
  ProportionsIcon,
  SettingsIcon,
  ShoppingBagIcon,
  SquareCheckIcon,
  SquareKanbanIcon,
  StickyNoteIcon,
  UserIcon,
  UsersIcon,
  WalletMinimalIcon,
  type LucideIcon,
  GithubIcon,
  RedoDotIcon,
  BrushCleaningIcon,
  FolderOpenIcon,
  HardHatIcon,
  TruckIcon,
  FileTextIcon,
  DollarSignIcon,
  BarChartIcon,
  ClipboardListIcon,
  MapPinIcon,
  CheckCircleIcon,
  LayoutDashboardIcon,
  BriefcaseIcon,
  Settings2Icon,
  TrendingUpIcon,
  LayoutGridIcon,
  FilesIcon,
  TestTubeIcon,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

// User role types

type NavGroup = {
  title: string;
  icon?: LucideIcon;
  items: NavItem;
  roles?: UserRole[];
};

type NavItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
  isComing?: boolean;
  isDataBadge?: string;
  isNew?: boolean;
  newTab?: boolean;
  roles?: UserRole[];
  requiresProject?: boolean;
  items?: NavItem;
}[];

type Project = {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'on-hold';
  progress: number;
};

// Project switcher now uses context data

export const navItems: NavGroup[] = [
  {
    title: "OVERVIEW",
    icon: LayoutDashboardIcon,
    items: [
      {
        title: "Dashboard",
        href: "/dashboard/default",
        icon: ChartPieIcon
      },
      {
        title: "Company Overview",
        href: "/dashboard/company-overview",
        icon: Building2Icon,
        roles: ['admin', 'technical_manager', 'company_manager']
      },
      {
        title: "All Projects",
        href: "/dashboard/all-projects",
        icon: FolderOpenIcon,
        roles: ['admin', 'technical_manager', 'company_manager']
      }
    ]
  },
  {
    title: "PROJECT MANAGEMENT",
    icon: BriefcaseIcon,
    items: [
      {
        title: "Project Details",
        href: "/dashboard/project-management",
        icon: FolderDotIcon,
        requiresProject: true
      },
      {
        title: "Project Scope",
        href: "/dashboard/project-scope",
        icon: ClipboardListIcon,
        requiresProject: true
      },
      {
        title: "Tasks & Phases",
        href: "/dashboard/apps/kanban",
        icon: SquareKanbanIcon,
        requiresProject: true
      },
      {
        title: "Schedule",
        href: "/dashboard/apps/calendar",
        icon: CalendarIcon,
        requiresProject: true
      },
      {
        title: "Work Orders",
        href: "/dashboard/apps/tasks",
        icon: ClipboardCheckIcon,
        requiresProject: true
      },
      {
        title: "Project Documents",
        href: "/dashboard/file-manager",
        icon: FolderIcon,
        requiresProject: true
      }
    ]
  },
  {
    title: "OPERATIONS",
    icon: Settings2Icon,
    items: [
      {
        title: "Change Orders",
        href: "/dashboard/change-orders",
        icon: RedoDotIcon,
        requiresProject: true
      },
      {
        title: "Materials & Equipment",
        href: "/dashboard/logistics",
        icon: TruckIcon,
        roles: ['admin', 'technical_manager', 'project_manager'],
        requiresProject: true
      },
      {
        title: "Material Orders",
        href: "#",
        icon: ShoppingBagIcon,
        roles: ['admin', 'technical_manager', 'project_manager'],
        requiresProject: true,
        items: [
          { title: "Orders Dashboard", href: "/dashboard/ecommerce" },
          { title: "Material List", href: "/dashboard/pages/products" },
          { title: "Order List", href: "/dashboard/pages/orders" },
          { title: "Create Order", href: "/dashboard/pages/products/create" }
        ]
      },
      {
        title: "Daily Reports",
        href: "/dashboard/apps/notes",
        icon: FileTextIcon,
        requiresProject: true
      },
      {
        title: "Site Inspections",
        href: "/dashboard/apps/todo-list-app",
        icon: CheckCircleIcon,
        roles: ['admin', 'technical_manager', 'project_manager'],
        requiresProject: true
      }
    ]
  },
  {
    title: "FINANCIAL",
    icon: TrendingUpIcon,
    items: [
      {
        title: "Project Budget",
        href: "/dashboard/finance",
        icon: DollarSignIcon,
        roles: ['admin', 'technical_manager', 'project_manager'],
        requiresProject: true
      },
      {
        title: "Proposals & Bids",
        href: "/dashboard/sales",
        icon: BadgeDollarSignIcon,
        roles: ['admin', 'technical_manager', 'company_manager']
      },
      {
        title: "Financial Reports",
        href: "/dashboard/financial-reports",
        icon: BarChartIcon,
        roles: ['admin', 'technical_manager', 'company_manager']
      }
    ]
  },
  {
    title: "BUSINESS",
    icon: UsersIcon,
    items: [
      {
        title: "Clients & Contacts",
        href: "/dashboard/crm",
        icon: UsersIcon,
        roles: ['admin', 'technical_manager', 'company_manager', 'project_manager']
      },
      {
        title: "Team Communication",
        href: "/dashboard/apps/chat",
        icon: MessageSquareIcon,
        isDataBadge: "5"
      },
      {
        title: "All My Tasks",
        href: "/dashboard/cross-project-tasks",
        icon: ClipboardListIcon,
        roles: ['admin', 'technical_manager', 'project_manager']
      },
      {
        title: "Messages",
        href: "/dashboard/apps/mail",
        icon: MailIcon
      }
    ]
  },
  {
    title: "Apps",
    icon: LayoutGridIcon,
    items: [
      {
        title: "Kanban",
        href: "/dashboard/apps/kanban",
        icon: SquareKanbanIcon,
        isNew: true
      },
      { title: "Notes", href: "/dashboard/apps/notes", icon: StickyNoteIcon, isDataBadge: "8" },
      { title: "Chats", href: "/dashboard/apps/chat", icon: MessageSquareIcon, isDataBadge: "5" },
      { title: "Mail", href: "/dashboard/apps/mail", icon: MailIcon, isNew: true },
      {
        title: "Todo List App",
        href: "/dashboard/apps/todo-list-app",
        icon: SquareCheckIcon,
        isNew: true
      },
      {
        title: "Tasks",
        href: "/dashboard/apps/tasks",
        icon: ClipboardCheckIcon
      },
      { title: "Calendar", href: "/dashboard/apps/calendar", icon: CalendarIcon },
    ]
  },
  {
    title: "Pages",
    icon: FilesIcon,
    items: [
      {
        title: "Users List",
        href: "/dashboard/pages/users",
        icon: UsersIcon
      },
      {
        title: "Profile",
        href: "/dashboard/pages/profile",
        icon: UserIcon
      },
      {
        title: "Onboarding Flow",
        href: "/dashboard/pages/onboarding-flow",
        icon: RedoDotIcon
      },
      {
        title: "Empty States",
        href: "/dashboard/pages/empty-states/01",
        icon: BrushCleaningIcon,
        items: [
          { title: "Empty States 01", href: "/dashboard/pages/empty-states/01" },
          { title: "Empty States 02", href: "/dashboard/pages/empty-states/02" },
          { title: "Empty States 03", href: "/dashboard/pages/empty-states/03" }
        ]
      },
      {
        title: "Settings",
        href: "/dashboard/pages/settings",
        icon: SettingsIcon,
        items: [
          { title: "Profile", href: "/dashboard/pages/settings" },
          { title: "Account", href: "/dashboard/pages/settings/account" },
          { title: "Appearance", href: "/dashboard/pages/settings/appearance" },
          { title: "Notifications", href: "/dashboard/pages/settings/notifications" },
          { title: "Display", href: "/dashboard/pages/settings/display" }
        ]
      },
      {
        title: "Pricing",
        href: "#",
        icon: BadgeDollarSignIcon,
        items: [
          { title: "Column Pricing", href: "/dashboard/pages/pricing/column" },
          { title: "Table Pricing", href: "/dashboard/pages/pricing/table" },
          { title: "Single Pricing", href: "/dashboard/pages/pricing/single" }
        ]
      },
      {
        title: "Authentication",
        href: "/",
        icon: FingerprintIcon,
        items: [
          { title: "Login v1", href: "/dashboard/login/v1" },
          { title: "Login v2", href: "/dashboard/login/v2" },
          { title: "Register v1", href: "/dashboard/register/v1" },
          { title: "Register v2", href: "/dashboard/register/v2" },
          { title: "Forgot Password", href: "/dashboard/forgot-password" }
        ]
      },
      {
        title: "Error Pages",
        href: "/",
        icon: FingerprintIcon,
        items: [
          { title: "404", href: "/dashboard/pages/error/404" },
          { title: "500", href: "/dashboard/pages/error/500" },
          { title: "403", href: "/dashboard/pages/error/403" }
        ]
      }
    ]
  },
  {
    title: "TESTING",
    icon: TestTubeIcon,
    items: [
      {
        title: "User Role Switcher",
        href: "/dashboard/user-switcher",
        icon: UserIcon,
        isNew: true
      }
    ]
  }
];

// Project Switcher Component
function ProjectSwitcher() {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const { currentUser, currentProject, setCurrentProject } = useUser();
  const { isMobile } = useSidebar();
  
  return (
    <SidebarGroup className="mb-2">
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            {/* Icon-only view for collapsed sidebar */}
            <div className="hidden group-data-[collapsible=icon]:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="w-full mb-1" title="MY PROJECTS">
                    <FolderOpenIcon className="h-4 w-4 shrink-0" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                  className="min-w-48 rounded-lg">
                  <DropdownMenuLabel>MY PROJECTS</DropdownMenuLabel>
                  {currentUser.projects.map((project) => (
                    <DropdownMenuItem
                      className={`text-sm hover:bg-accent/10 cursor-pointer ${project.id === currentProject?.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setCurrentProject(project)}
                      key={project.id}>
                      <span className="truncate">{project.name}</span>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/projects/browse" className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10">
                      + Browse All
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Full view for expanded sidebar */}
            <Collapsible 
              open={isExpanded} 
              onOpenChange={setIsExpanded}
              className="group-data-[collapsible=icon]:hidden"
            >
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className="w-full hover:bg-accent/10 hover:text-foreground px-2 py-1">
                  <FolderOpenIcon className="h-4 w-4 shrink-0" />
                  <span>MY PROJECTS</span>
                  <ChevronRight className={`ml-auto h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="pb-2">
                  <SidebarMenuSub className="ml-3 border-l-2 border-muted/20 pl-1 max-w-full">
                  {currentUser.projects.map((project) => (
                    <SidebarMenuSubItem key={project.id}>
                      <SidebarMenuSubButton
                        className={`text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-0.5 ${project.id === currentProject?.id ? 'bg-accent text-accent-foreground' : ''}`}
                        onClick={() => setCurrentProject(project)}
                        title={project.name}>
                        <span className="mr-1 text-muted-foreground/50 text-xs">└─</span>
                        <span className="truncate text-xs">{project.name}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/dashboard/projects/browse" className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-0.5">
                        <span className="mr-1 text-muted-foreground/50 text-xs">└─</span>
                        <span className="text-xs">+ Browse All</span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function NavMain() {
  const pathname = usePathname();
  const { isMobile } = useSidebar();
  const { currentUser, currentProject } = useUser();
  
  const userRole = currentUser.role;
  const hasProjectSelected = !!currentProject;

  // State for tracking which categories are expanded
  const getDefaultExpandedState = () => {
    // Always return the same default state for both server and client
    const defaults: Record<string, boolean> = {};
    if (userRole === 'client') {
      defaults['PROJECT MANAGEMENT'] = true;
      defaults['OVERVIEW'] = false;
      defaults['OPERATIONS'] = false;
      defaults['FINANCIAL'] = false;
      defaults['BUSINESS'] = false;
    } else {
      defaults['OVERVIEW'] = true;
      defaults['PROJECT MANAGEMENT'] = true;
      defaults['OPERATIONS'] = false;
      defaults['FINANCIAL'] = false;
      defaults['BUSINESS'] = false;
    }
    return defaults;
  };

  const [expandedCategories, setExpandedCategories] = React.useState<Record<string, boolean>>(getDefaultExpandedState);
  const [hasLoadedFromStorage, setHasLoadedFromStorage] = React.useState(false);

  // Load saved preferences from localStorage after hydration
  React.useEffect(() => {
    if (typeof window !== 'undefined' && !hasLoadedFromStorage) {
      const saved = localStorage.getItem('sidebar-categories-expanded');
      if (saved) {
        try {
          const parsedState = JSON.parse(saved);
          setExpandedCategories(parsedState);
        } catch (error) {
          console.warn('Failed to parse saved sidebar state:', error);
        }
      }
      setHasLoadedFromStorage(true);
    }
  }, [hasLoadedFromStorage]);

  // Save to localStorage whenever state changes (but only after initial load)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && hasLoadedFromStorage) {
      localStorage.setItem('sidebar-categories-expanded', JSON.stringify(expandedCategories));
    }
  }, [expandedCategories, hasLoadedFromStorage]);

  const toggleCategory = (categoryTitle: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryTitle]: !prev[categoryTitle]
    }));
  };

  // Filter navigation items based on user role and project context
  const filteredNavItems = navItems.map(nav => ({
    ...nav,
    items: nav.items
      .filter(item => 
        hasAccess(item.roles, userRole) && // Filter out items user can't access
        shouldShowItem(item.requiresProject, hasProjectSelected)
      )
      .map(item => ({
        ...item,
        // Filter sub-items if they exist
        items: item.items ? item.items.filter(subItem => 
          hasAccess(subItem.roles, userRole) && 
          shouldShowItem(subItem.requiresProject, hasProjectSelected)
        ) : undefined
      }))
  })).filter(nav => nav.items.length > 0); // Remove empty sections

  return (
    <>
      <ProjectSwitcher />
      {filteredNavItems.map((nav) => (
        <SidebarGroup key={nav.title}>
          {/* Icon-only view for collapsed sidebar */}
          <div className="hidden group-data-[collapsible=icon]:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="w-full mb-1" title={nav.title}>
                  {nav.icon && <nav.icon className="h-4 w-4 shrink-0" />}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
                className="min-w-48 rounded-lg">
                <DropdownMenuLabel>{nav.title}</DropdownMenuLabel>
                {nav.items.map((item) => (
                  Array.isArray(item.items) && item.items.length > 0 ? (
                    // Handle items with sub-items
                    <DropdownMenu key={item.title}>
                      <DropdownMenuTrigger asChild>
                        <DropdownMenuItem 
                          className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 cursor-pointer"
                          onSelect={(e) => e.preventDefault()}>
                          {item.icon && <item.icon className="mr-2 h-4 w-4" />}
                          {item.title}
                          <ArrowRight className="ml-auto h-3 w-3" />
                        </DropdownMenuItem>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        side="right"
                        className="min-w-40 rounded-lg">
                        <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
                        {item.items.map((subItem) => (
                          <DropdownMenuItem
                            className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10"
                            asChild
                            key={subItem.title}>
                            <a href={subItem.href}>
                              {subItem.title}
                            </a>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    // Handle regular items
                    <DropdownMenuItem
                      className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10"
                      asChild
                      key={item.title}>
                      <a href={item.href}>
                        {item.icon && <item.icon className="mr-2 h-4 w-4" />}
                        {item.title}
                      </a>
                    </DropdownMenuItem>
                  )
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          {/* Full view for expanded sidebar */}
          <Collapsible 
            open={expandedCategories[nav.title] ?? false} 
            onOpenChange={() => toggleCategory(nav.title)}
            className="group-data-[collapsible=icon]:hidden"
          >
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="cursor-pointer hover:bg-accent/10 rounded-md px-2 py-1 flex items-center justify-between group" 
                                 title={nav.title}>
                <div className="flex items-center gap-2">
                  {nav.icon && <nav.icon className="h-4 w-4 shrink-0" />}
                  <span>{nav.title}</span>
                </div>
                <ChevronRight className={`h-4 w-4 transition-transform duration-200 ${expandedCategories[nav.title] ? 'rotate-90' : ''}`} />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarGroupContent className="flex flex-col gap-2">
                <SidebarMenuSub className="ml-4 border-l-2 border-muted/20 pl-1">
                  {nav.items.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      {Array.isArray(item.items) && item.items.length > 0 ? (
                        <>
                          <div className="hidden group-data-[collapsible=icon]:block">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <SidebarMenuSubButton className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-1">
                                  <span className="mr-1 text-muted-foreground/50">└─</span>
                                  <span>{item.title}</span>
                                  <ArrowRight className="ml-auto h-2 w-2 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                                </SidebarMenuSubButton>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent
                                side={isMobile ? "bottom" : "right"}
                                align={isMobile ? "end" : "start"}
                                className="min-w-48 rounded-lg">
                                <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
                                {item.items?.map((subItem) => (
                                  <DropdownMenuItem
                                    className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10"
                                    asChild
                                    key={subItem.title}>
                                    <a href={subItem.href}>
                                      <span className="mr-2 text-muted-foreground/50">└─</span>
                                      {subItem.title}
                                    </a>
                                  </DropdownMenuItem>
                                ))}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          <Collapsible className="group/collapsible block group-data-[collapsible=icon]:hidden">
                            <CollapsibleTrigger asChild>
                              <SidebarMenuSubButton
                                className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-1">
                                <span className="mr-1 text-muted-foreground/50">└─</span>
                                <span>{item.title}</span>
                                <ArrowRight className="ml-auto h-2 w-2 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                              </SidebarMenuSubButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub className="ml-4 border-l-2 border-muted/20 pl-1">
                                {item?.items?.map((subItem, key) => (
                                  <SidebarMenuSubItem key={key}>
                                    <SidebarMenuSubButton
                                      className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-1"
                                      isActive={pathname === subItem.href}
                                      asChild>
                                      <Link href={subItem.href} target={subItem.newTab ? "_blank" : ""}>
                                        <span className="mr-1 text-muted-foreground/50">└─</span>
                                        <span className="text-xs">{subItem.title}</span>
                                      </Link>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                ))}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </Collapsible>
                        </>
                      ) : (
                        <SidebarMenuSubButton
                          className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 py-1"
                          isActive={pathname === item.href}
                          asChild>
                          <Link href={item.href} target={item.newTab ? "_blank" : ""}>
                            <span className="mr-1 text-muted-foreground/50">└─</span>
                            <span className="text-sm">{item.title}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      )}
                      {!!item.isComing && (
                        <SidebarMenuBadge className="text-xs opacity-50">
                          Coming
                        </SidebarMenuBadge>
                      )}
                      {!!item.isNew && (
                        <SidebarMenuBadge className="text-xs border border-green-400 text-green-600">
                          New
                        </SidebarMenuBadge>
                      )}
                      {!!item.isDataBadge && (
                        <SidebarMenuBadge className="text-xs">
                          {item.isDataBadge}
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      ))}
    </>
  );
}
