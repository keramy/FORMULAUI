# Construction Dashboard - Architecture Design Document

## Overview
This document outlines the redesigned architecture for the construction management dashboard, focusing on improved user experience, simplified permissions, and clear separation between company-level and project-specific functionality.

## Current vs Proposed Architecture

### Current Architecture (Problems)
```
Sidebar (Cluttered)
├── Dashboard
├── PROJECT MANAGEMENT
│   ├── Project Details
│   ├── Project Scope
│   ├── Tasks & Phases
│   ├── Schedule
│   ├── Work Orders  ❌ Redundant
│   └── Project Documents
├── OPERATIONS
├── FINANCIAL
├── BUSINESS
└── Apps
```

**Issues:**
- ❌ Complex permission checks on multiple routes
- ❌ Scattered project information across pages
- ❌ Redundant navigation (Work Orders vs Tasks)
- ❌ Context switching between project-related pages
- ❌ Unclear distinction between company vs project features

### Proposed Architecture (Solution)

```
SIDEBAR (Global/Company Level)
├── Dashboard (Company overview)
├── Projects 
│   └── All Projects → Select Project → Opens Tabbed Project View
├── Reports Builder (Global) ⭐ NEW
│   ├── Create Report (Line-by-line + Photos)
│   ├── My Reports  
│   └── All Reports (Filtered by user access)
├── Company Analytics
│   ├── Financial Overview
│   ├── Resource Utilization
│   └── Project Performance
├── Team & Resources
└── Settings

PROJECT PAGE (When Project Selected)
└── Tabs (All Project Work)
    ├── Overview (Phases, KPIs, Reminders)
    ├── Scope (Project scope details)
    ├── Tasks (Table/Card view + Subtasks) ⭐ ENHANCED
    ├── Schedule (Calendar - Expandable to full page)
    ├── Budget (Project-specific finances)
    ├── Documents (Project file management)
    └── Reports (View project-specific reports)
```

## Key Benefits

### 1. Simplified Permission System
```javascript
// Before: Complex multi-route permissions
if (canAccessProjectDetails && canAccessScope && canAccessTasks && canAccessSchedule...)

// After: Simple project-level permissions
if (canAccessProject(projectId)) {
  // Control tab visibility by role
  const visibleTabs = getTabsForRole(user.role, project)
}
```

### 2. Clear Mental Model
- **Sidebar = WHERE** (Company level, project selection)
- **Tabs = WHAT** (Project-specific work)

### 3. Better User Flow
- Manager: "Need company overview" → Sidebar
- PM: "Work on Highway 101" → Select project → Use tabs
- Client: "Check my project" → Limited tabs, focused view

## Detailed Feature Specifications

### Reports Builder (Global Sidebar Feature)

**Workflow:**
1. **Create Report** → Line-by-line entry system
2. **Add Entries** → Text descriptions with photo attachments
3. **Continue** → Repeat for multiple line items
4. **Preview** → Review complete report
5. **Publish** → Share as PDF + Store in app
6. **Access Control** → Users see reports filtered by project access

**Features:**
- Photo attachments per line item
- PDF export functionality
- Report templates for common construction reports
- Sharing and permissions management
- Search and filter capabilities

### Tasks System (Project Tab)

**View Options:**
- **Table View** - Sortable/filterable data table
- **Card View** - Kanban-style boards (To Do, In Progress, Done)
- **Subtasks** - Hierarchical task breakdown

**Example:**
```
Task: Foundation Work
├── Subtask: Site Excavation
├── Subtask: Rebar Installation  
├── Subtask: Concrete Pour
└── Subtask: Curing & Inspection
```

### Schedule (Project Tab)

**Behavior:**
- Default: Embedded calendar view in tab
- Expansion: Navigate to full-page calendar with project context maintained
- Integration: Tasks and milestones from project phases

## Role-Based Access Control

### Admin/Technical Manager
**Sidebar Access:**
- ✅ Full company dashboard
- ✅ All projects
- ✅ All reports (create/view)
- ✅ Company analytics
- ✅ Team management

**Project Tabs:**
- ✅ All tabs for selected project

### Project Manager  
**Sidebar Access:**
- ✅ Limited company dashboard
- ✅ Assigned projects only
- ✅ Create/view project reports
- ⚠️ Limited company analytics

**Project Tabs:**
- ✅ All tabs except sensitive financial data

### Client
**Sidebar Access:**
- ⚠️ Minimal dashboard
- ✅ Their projects only
- ✅ View reports (their projects)
- ❌ No company analytics

**Project Tabs:**
- ✅ Overview
- ✅ Schedule  
- ✅ Documents
- ✅ Reports (read-only)
- ❌ Budget (unless specifically granted)
- ❌ Tasks (unless specifically granted)

## Implementation Plan

### Phase 1: Core Refactoring
1. Update sidebar navigation structure
2. Create tabbed project page layout
3. Move existing components to tabs
4. Implement tab-based routing

### Phase 2: Enhanced Features
1. Build Reports Builder functionality
2. Enhance Tasks system with table/card views
3. Add subtask capability
4. Implement calendar expansion

### Phase 3: Optimization
1. Lazy loading for tab components
2. Performance optimization
3. Mobile responsiveness
4. User experience refinements

## Technical Considerations

### Component Organization
```
/app/dashboard/(auth)/
├── project-management/ (Main tabbed project page)
│   ├── page.tsx (Tab container)
│   └── components/
│       ├── project-overview.tsx
│       ├── project-scope.tsx
│       ├── project-tasks.tsx
│       ├── project-schedule.tsx
│       ├── project-budget.tsx
│       ├── project-documents.tsx
│       └── project-reports.tsx
├── projects/ (Company-level project management)
├── reports/ (Global reports builder)
└── analytics/ (Company analytics)
```

### Performance Optimization
- **Lazy Loading**: Load tab content only when accessed
- **Code Splitting**: Separate bundles for heavy components
- **Caching**: Cache project data between tab switches
- **Preloading**: Load adjacent tabs in background

### URL Structure
```
/dashboard/project-management?project=highway-101&tab=budget
/dashboard/project-management?project=downtown-mall&tab=tasks
/dashboard/reports/create
/dashboard/projects (All projects view)
```

## Migration Strategy

### Existing Pages to Migrate
- `/dashboard/project-scope` → Tab
- `/dashboard/apps/kanban` → Enhanced Tasks tab
- `/dashboard/apps/calendar` → Schedule tab (expandable)
- `/dashboard/file-manager` → Documents tab
- Remove `/dashboard/apps/tasks` (redundant work orders)

### Sidebar Cleanup
1. Remove PROJECT MANAGEMENT section
2. Add "Projects" with "All Projects" link
3. Add "Reports Builder" section
4. Reorganize remaining sections for clarity

## Success Metrics

### User Experience
- ✅ Reduced clicks to access project information
- ✅ Faster task completion times
- ✅ Improved user satisfaction scores
- ✅ Reduced training time for new users

### Technical
- ✅ Simplified permission logic
- ✅ Reduced code duplication
- ✅ Better component reusability
- ✅ Improved performance metrics

### Business
- ✅ Higher user adoption rates
- ✅ Reduced support tickets
- ✅ Improved project collaboration
- ✅ Better reporting capabilities

## Conclusion

This architecture redesign addresses the core issues of the current system while providing a foundation for future growth. The clear separation between company-level and project-specific functionality, combined with the simplified permission model, will result in a more intuitive and maintainable application.

The tabbed approach for project management follows industry best practices seen in tools like Jira, Asana, and Monday.com, while the global reports builder addresses the specific needs of the construction industry.

---

*This document serves as the implementation blueprint for the construction dashboard refactoring project.*