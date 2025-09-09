# Construction Project Management System

A comprehensive construction project management application built with modern web technologies. Streamline your construction projects with powerful tools for project tracking, team collaboration, financial management, and resource coordination.

This is a [Next.js 15](https://nextjs.org/) project built with React 19, TypeScript, and shadcn/ui components.

## Installation

Follow these steps to get your project up and running locally:

1. Clone the repository:

    ```sh
    git clone <your-repository-url>
    cd construction-project-management
    ```

2. Install dependencies:

    ```sh
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

   If you encounter any problems installing packages, try adding the `--legacy-peer-deps` or `--force` flag:

    ```sh
    npm install --legacy-peer-deps
    ```

3. Run the development server:

    ```sh
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the result.

4. To customize the application, examine the files under the app folder and components folder.

## Key Features

### 📊 **Project Management**
- **Dashboard Overview** - Real-time project status and key metrics
- **Kanban Boards** - Visual task management with drag & drop
- **Task Management** - Detailed work orders and assignments
- **Project Scheduling** - Calendar integration with milestone tracking

### 💼 **Client & Vendor Management**
- **CRM System** - Client, subcontractor, and vendor relationships
- **Sales Pipeline** - Proposals, bids, and contract management
- **Communication** - Integrated chat and mail systems

### 💰 **Financial Management**
- **Budget Tracking** - Project budgets and cost monitoring
- **Financial Reports** - Revenue, expenses, and profitability
- **Material Orders** - Purchase order management and tracking

### 📁 **Document Management**
- **File Storage** - Blueprints, permits, contracts, and photos
- **Document Organization** - Structured folder system
- **Version Control** - Track document changes and revisions

### 🏗️ **Resource Management**
- **Logistics** - Material tracking and equipment management
- **Team Coordination** - Worker schedules and task assignments
- **Daily Checklists** - Site inspections and safety protocols

### 📝 **Documentation & Notes**
- **Rich Text Editor** - Detailed project notes and observations
- **Site Inspection Reports** - Mobile-friendly inspection forms
- **Meeting Notes** - Track decisions and action items

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI Components**: shadcn/ui, Radix UI, Tailwind CSS 4
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Calendar**: FullCalendar
- **Drag & Drop**: @dnd-kit, @hello-pangea/dnd
- **Rich Text**: TipTap
- **Animations**: Motion (Framer Motion successor)

## Minimum System Requirements

- Node.js version 20 and above
- Modern web browser with JavaScript enabled

Note: If you experience problems with versions above Node.js v20, please use version v20.