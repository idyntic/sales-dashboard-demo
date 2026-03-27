# Sales Dashboard Demo

## Overview

A professional sales analytics dashboard built for sales managers to monitor team performance, track revenue, and manage deals. This is a demo/portfolio project showcasing clean architecture, professional tooling, and modern React development practices.

## Goals

- **Product**: Deliver a polished, functional sales dashboard with 3 core pages (Overview, Team, Deals)
- **Architecture**: Clean separation of concerns — API layer, services, hooks, components
- **Craft**: Demonstrate professional engineering practices (TypeScript, testing, linting, conventional commits)
- **Swap-readiness**: MSW-based API layer that can be replaced with a real backend without refactoring

## Target User

Sales manager who needs to:
- See overall team KPIs at a glance
- Compare sales rep performance
- Track individual deals through the pipeline

## Tech Stack

| Layer        | Choice              |
|--------------|---------------------|
| Framework    | React + Vite        |
| Language     | TypeScript          |
| Styling      | Tailwind CSS        |
| Charts       | Recharts            |
| Tables       | TanStack Table      |
| API Mocking  | MSW v2              |
| Routing      | React Router v6     |
| Server State | TanStack Query      |
| Linting      | ESLint + Prettier   |

## Pages

1. **Overview** — KPI cards, revenue trend chart, recent activity
2. **Team** — Sales rep leaderboard with stats
3. **Deals** — Sortable/filterable pipeline table

## Constraints

- No real backend — all data is mock via MSW
- No authentication for v1
- No write operations for v1 (read-only dashboard)
- Desktop-first (responsive is a bonus, not a requirement for v1)
