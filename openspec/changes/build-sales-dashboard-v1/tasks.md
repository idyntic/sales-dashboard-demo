# Tasks: Build Sales Dashboard v1

## Phase 1: Project Setup

- [x] **1.1** Initialize Vite + React + TypeScript project
- [x] **1.2** Install dependencies: Tailwind CSS, React Router, TanStack Query, TanStack Table, Recharts, MSW
- [x] **1.3** Configure Tailwind CSS with custom theme (colors, fonts)
- [x] **1.4** Set up ESLint + Prettier
- [x] **1.5** Set up folder structure (api/, services/, hooks/, components/, pages/, types/, mock/, lib/)
- [x] **1.6** Configure TypeScript strict mode + path aliases
- [x] **1.7** Initialize git with conventional commits setup
- [x] **1.8** Set up TanStack Query client + provider

## Phase 2: Types + Mock Data

- [x] **2.1** Define TypeScript interfaces: Deal, SalesRep, KPIs, RevenuePoint, Activity
- [x] **2.2** Create mock data generators for deals (20-30 realistic deals)
- [x] **2.3** Create mock data generators for sales reps (6-8 reps)
- [x] **2.4** Create mock data generators for overview KPIs + revenue trend (12 months)
- [x] **2.5** Create mock data generators for recent activity feed

## Phase 3: MSW + API Layer

- [x] **3.1** Set up MSW in main.tsx (browser setup + worker start)
- [x] **3.2** Create MSW handlers for overview endpoints (GET /api/kpis, GET /api/revenue, GET /api/activity)
- [x] **3.3** Create MSW handlers for team endpoints (GET /api/reps, GET /api/reps/:id)
- [x] **3.4** Create MSW handlers for deals endpoints (GET /api/deals, GET /api/deals/:id)
- [x] **3.5** Create fetch wrapper functions in api/ (deals.ts, team.ts, overview.ts)
- [x] **3.6** Create service layer for data transformation

## Phase 4: Layout + Routing

- [x] **4.1** Create Layout component with sidebar + header
- [x] **4.2** Create Sidebar component with navigation links
- [x] **4.3** Create Header component with page title + date range placeholder
- [x] **4.4** Set up React Router with 3 routes: /, /team, /deals
- [x] **4.5** Create placeholder page components

## Phase 5: Overview Page

- [x] **5.1** Create useOverview hook (useQuery for KPIs, revenue, activity)
- [x] **5.2** Create KPICard component (icon, label, value, trend)
- [x] **5.3** Build KPI cards row (4 cards)
- [x] **5.4** Create RevenueChart component (Recharts line/area chart)
- [x] **5.5** Create ActivityFeed component (list of recent deal events)
- [x] **5.6** Assemble OverviewPage

## Phase 6: Team Page

- [x] **6.1** Create useTeamStats hook
- [x] **6.2** Create RepLeaderboard component (TanStack Table)
- [x] **6.3** Add sorting to leaderboard
- [x] **6.4** Style with rank badges, avatars, formatted numbers
- [x] **6.5** Assemble TeamPage

## Phase 7: Deals Page

- [x] **7.1** Create useDeals hook
- [x] **7.2** Create DealsTable component (TanStack Table)
- [x] **7.3** Add column sorting
- [x] **7.4** Add stage filter (dropdown)
- [x] **7.5** Add rep filter (dropdown)
- [x] **7.6** Style stage badges with colors per stage
- [x] **7.7** Format currency and dates
- [x] **7.8** Assemble DealsPage

## Phase 8: Polish + Tooling

- [x] **8.1** Add loading skeletons for all pages
- [x] **8.2** Add error states for all queries
- [x] **8.3** Responsive: collapse sidebar on mobile
- [x] **8.4** Final styling pass — consistent spacing, colors, typography
- [ ] **8.5** Add README.md with project description, setup instructions
