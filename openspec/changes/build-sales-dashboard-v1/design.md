# Design: Sales Dashboard v1

## Architecture

```
src/
├── api/                  # MSW handlers + request functions
│   ├── handlers.ts       # MSW request handlers (fake data)
│   ├── deals.ts          # fetchDeals(), fetchDealById()
│   ├── team.ts           # fetchTeamStats(), fetchReps()
│   └── overview.ts       # fetchKPIs(), fetchRevenueTrend()
│
├── services/             # Business logic (transform API data)
│   ├── deals.service.ts
│   ├── team.service.ts
│   └── overview.service.ts
│
├── hooks/                # React Query hooks
│   ├── useDeals.ts
│   ├── useTeamStats.ts
│   └── useOverview.ts
│
├── components/           # Shared UI components
│   ├── layout/           # Sidebar, Header, Layout
│   ├── charts/           # RevenueChart, etc.
│   ├── tables/           # DealsTable, RepLeaderboard
│   ├── cards/            # KPICard, ActivityCard
│   └── ui/               # Button, Badge, Spinner
│
├── pages/                # Route-level components
│   ├── OverviewPage.tsx
│   ├── TeamPage.tsx
│   └── DealsPage.tsx
│
├── types/                # TypeScript interfaces
│   ├── deal.ts
│   ├── rep.ts
│   └── overview.ts
│
├── mock/                 # Mock data generators
│   ├── deals.ts
│   ├── reps.ts
│   └── overview.ts
│
├── lib/                  # Utilities
│   ├── queryClient.ts    # TanStack Query config
│   └── utils.ts          # formatCurrency, formatDate, etc.
│
├── App.tsx               # Router setup
├── main.tsx              # Entry point + MSW + QueryClient
└── index.css             # Tailwind imports
```

## Data Flow

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Page    │────▶│  Hook    │────▶│  API     │────▶│   MSW    │
│Component │     │useQuery  │     │fetch call│     │ handler  │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
                       │                                  │
                       │◀───────── fake data ────────────┘
                       │
                       ▼
                 ┌──────────┐
                 │ Service  │ (transform if needed)
                 └──────────┘
```

## Key Interfaces

```typescript
// types/deal.ts
interface Deal {
  id: string;
  name: string;
  company: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
  repId: string;
  repName: string;
  createdAt: string;
  closeDate: string;
}

// types/rep.ts
interface SalesRep {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  dealsClosed: number;
  totalRevenue: number;
  winRate: number;
}

// types/overview.ts
interface KPIs {
  totalRevenue: number;
  dealsClosed: number;
  winRate: number;
  avgDealSize: number;
}

interface RevenuePoint {
  month: string;
  revenue: number;
}
```

## MSW Strategy

- All handlers in `api/holders.ts`
- Mock data generated with realistic distributions in `mock/`
- Started in `main.tsx` before React renders
- Console log: `[MSW] Mocking enabled` so it's clear when active

## Styling Approach

- Tailwind CSS utility-first
- Consistent color palette: primary blue, success green, warning amber, danger red
- Chart colors: defined as Tailwind theme extension
- Layout: fixed sidebar (w-64) + fluid content area
- Responsive breakpoints: mobile hides sidebar behind hamburger

## Git Workflow

- `main` — stable, deployable
- Feature branches: `feat/overview-page`, `feat/team-page`, etc.
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`
- PRs with descriptions before merge
