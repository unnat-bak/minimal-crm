# Minimal CRM

A Notion-style CRM for tracking sales opportunities. Built with Next.js, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Features

- **App shell** — Sidebar navigation, top header with breadcrumbs, search, and page headers
- **Dashboard** — Pipeline summary stats and recent opportunities at `/`
- **Opportunities** — Notion-inspired database view at `/opportunities` with status pills, assignee chips, due dates, and descriptions
- **Detail panel** — Side peek panel matching the reference design: top bar navigation, properties, tabs, and activity timeline
- **URL-based selection** — Click a row to open `/opportunities?id=opp-299`; use browser back/forward or Escape to close
- **Mock data** — 17 seeded opportunities for local development (no auth or database required)

## Routes

| Path | Description |
| ---- | ----------- |
| `/` | Dashboard with pipeline overview |
| `/opportunities` | Full opportunities table |
| `/contacts` | Contacts (placeholder) |
| `/companies` | Companies (placeholder) |
| `/activities` | Activity feed (placeholder) |
| `/settings` | Workspace settings (placeholder) |

## Project structure

```
src/
├── app/(app)/        # CRM pages wrapped in AppShell layout
├── components/
│   ├── layout/         # Sidebar, TopHeader, Breadcrumbs, PageHeader
│   ├── opportunities/  # CRM-specific UI
│   └── ui/             # Shared primitives (Button, Sheet)
├── hooks/            # Client hooks (URL selection state)
└── lib/
    ├── types.ts        # Opportunity, Person, Activity types
    ├── navigation.ts   # Sidebar nav and breadcrumb config
    ├── mock-data.ts    # Seed data
    └── opportunities.ts # Data accessor layer (swap for Supabase later)
```

## Adding Supabase later

Replace the functions in [`src/lib/opportunities.ts`](src/lib/opportunities.ts) with async Supabase queries. The UI components consume typed `Opportunity` objects and should not need changes.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |
