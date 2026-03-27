# Proposal: Build Sales Dashboard v1

## Context

We need a professional sales analytics dashboard to showcase engineering capabilities. The project uses React + TypeScript with a mock API layer (MSW) that's structured for easy swap to a real backend later.

## What We're Building

A 3-page sales dashboard for sales managers:

```
┌─────────────────────────────────────────────┐
│  Sidebar Nav  │  Header + Date Filter       │
├───────────────┼─────────────────────────────┤
│               │                             │
│  Overview     │  KPI Cards + Revenue Chart  │
│  Team         │  Rep Leaderboard            │
│  Deals        │  Sortable Deals Table       │
│               │                             │
└───────────────┴─────────────────────────────┘
```

### Page 1: Overview
- KPI cards: Total Revenue, Deals Closed, Win Rate, Avg Deal Size
- Revenue trend chart (monthly, last 12 months)
- Recent activity feed (last 10 deal events)

### Page 2: Team
- Sales rep leaderboard table
- Columns: Name, Deals Closed, Revenue, Win Rate, Rank
- Sortable by any column

### Page 3: Deals
- Full deals table with filtering and sorting
- Columns: Deal Name, Company, Value, Stage, Rep, Close Date
- Filter by stage, rep, date range

## Approach

- MSW intercepts all `fetch` calls — components make real HTTP requests
- TanStack Query handles loading, error, and caching states
- Clean folder structure: `api/`, `services/`, `hooks/`, `components/`, `pages/`
- TypeScript throughout with strict mode
- Conventional commits from the start

## Non-Goals (v1)

- Authentication / login
- Create, update, or delete operations
- Real backend integration
- Mobile-first responsive design
- Real-time updates
