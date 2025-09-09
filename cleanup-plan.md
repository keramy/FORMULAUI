# Construction Project Management - Component Cleanup Plan

## Decision Tracking

### Dashboard Sections
- [x] **academy** - Status: REMOVE ❌
- [x] **crm** - Status: KEEP ✅ (for clients, subcontractors, vendors)  
- [x] **crypto** - Status: REMOVE ❌
- [x] **default** - Status: KEEP ✅ (base dashboard layout)
- [x] **ecommerce** - Status: KEEP ✅ (adapt: orders→material orders, revenue→budgets, reviews→client feedback)
- [x] **file-manager** - Status: KEEP ✅ (blueprints, permits, contracts, photos, reports)
- [x] **finance** - Status: KEEP ✅ (project budgets, cost tracking, invoicing, expenses)
- [x] **hospital-management** - Status: REMOVE ❌
- [x] **hotel** - Status: REMOVE ❌
- [x] **logistics** - Status: KEEP ✅ (material tracking, equipment management, delivery scheduling)
- [x] **pages** - Status: KEEP ✅ (profiles, settings, authentication, user management)
- [x] **project-management** - Status: KEEP ✅ (core functionality - construction project tracking)
- [x] **sales** - Status: KEEP ✅ (proposals, bids, client contracts, project leads)
- [x] **website-analytics** - Status: REMOVE ❌

### Apps
- [x] **ai-chat** - Status: REMOVE ❌
- [x] **ai-image-generator** - Status: REMOVE ❌
- [x] **api-keys** - Status: REMOVE ❌
- [x] **calendar** - Status: KEEP ✅ (scheduling, milestones, deadlines - can adapt for Gantt chart)
- [x] **chat** - Status: KEEP ✅ (team communication, site updates, coordination)
- [x] **file-manager** - Status: REMOVE ❌ (keeping dashboard version instead)
- [x] **kanban** - Status: KEEP ✅ (construction phases, task management with drag & drop)
- [x] **mail** - Status: KEEP ✅ (client/vendor communication - decide later if needed)
- [x] **notes** - Status: KEEP ✅ (site inspection notes, meeting notes, project observations)
- [x] **pos-system** - Status: REMOVE ❌
- [x] **tasks** - Status: KEEP ✅ (work orders, task assignments, progress tracking)
- [x] **todo-list-app** - Status: KEEP ✅ (daily site tasks, safety checklists, inspections)

## Final Decisions

### ✅ TO KEEP (16 components):
**Dashboard Sections:** crm, default, ecommerce, file-manager, finance, logistics, pages, project-management, sales
**Apps:** calendar, chat, kanban, mail, notes, tasks, todo-list-app

### ❌ TO REMOVE (10 components):
**Dashboard Sections:** academy, crypto, hospital-management, hotel, website-analytics  
**Apps:** ai-chat, ai-image-generator, api-keys, file-manager, pos-system

### 🔄 RECOMMENDED ADAPTATIONS:
- **ecommerce** → Construction material orders & project financials
- **crm** → Client, subcontractor & vendor management  
- **logistics** → Material tracking & equipment management
- **sales** → Proposals, bids & contracts
- **calendar** → Project scheduling (potential Gantt chart)
- **kanban** → Construction phase workflows
- **tasks** → Work orders & assignments
- **todo-list-app** → Daily site checklists

**CLEANUP RESULT:** Removing ~38% of components while keeping all construction-relevant functionality!