# Sales Dashboard

A professional sales analytics dashboard built with React, TypeScript, and modern tooling. Designed for sales managers to monitor team performance, track revenue, and manage deals.

## Features

- **Overview** — KPI cards, revenue trend chart, recent activity feed
- **Team** — Sales rep leaderboard with sortable columns
- **Deals** — Filterable pipeline table with stage and rep filters
- **Responsive** — Collapsible sidebar on mobile
- **Loading states** — Skeleton loaders for all data views

## Tech Stack

| Layer        | Technology                |
| ------------ | ------------------------- |
| Framework    | React 19 + Vite           |
| Language     | TypeScript (strict)       |
| Styling      | Tailwind CSS              |
| Charts       | Recharts                  |
| Tables       | TanStack Table            |
| Server State | TanStack Query            |
| API Mocking  | MSW (Mock Service Worker) |
| Routing      | React Router v7           |
| Icons        | Lucide React              |
| Linting      | ESLint + Prettier         |
| Git Hooks    | Husky + Commitlint        |

## Architecture

```
src/
├── api/          # MSW handlers + fetch functions
├── services/     # Business logic / data transforms
├── hooks/        # React Query hooks
├── components/   # UI components (layout, cards, charts, tables)
├── pages/        # Route-level components
├── types/        # TypeScript interfaces
├── mock/         # Mock data generators
└── lib/          # Utilities (queryClient, formatters)
```

The API layer uses MSW to intercept `fetch` calls and return mock data. To swap to a real backend, remove MSW and point the fetch functions at your API — no component changes needed.

## Getting Started

```bash
# Install dependencies
npm install

# Generate MSW service worker
npx msw init public --save

# Start dev server
npm run dev
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Production build         |
| `npm run lint`    | Run ESLint               |
| `npm run format`  | Format with Prettier     |
| `npm run preview` | Preview production build |

## Git Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting, no code change
refactor: code restructuring
chore: tooling, deps, config
```

Commits are validated via Husky + Commitlint.
