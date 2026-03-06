# Implementation Plan: HTML Pages to React Migration

**Branch**: `002-html-pages-to-react` | **Date**: 2026-03-06 | **Spec**: [spec.md](./spec.md)

## Summary

Migrate three static HTML prototypes (`gas_consumption.html`, `maintenance_log.html`, `service_reminders.html`) into modular, typed React components within the existing Next.js 16 App Router structure. Pages are placed inside the `(main)` authenticated route group and assembled from small single-responsibility components. The key translation bridge: HTML prototypes use **Tailwind CSS** for styling, but the production project uses **Ant Design v6** + **SCSS Modules** + **CSS custom properties** — all Tailwind markup must be re-expressed using AntD primitives and the existing `COLORS.ts` design token constants. Forms use `react-hook-form` (new install). Two shared UI primitives (`EmptyState`, `StatusBadge`) are created in `@/components/ui/`.

---

## Technical Context

**Language/Version**: TypeScript 5, React 19, Next.js 16.1.6  
**Primary Dependencies**: Ant Design v6, react-hook-form (new), @ant-design/icons, SCSS (sass)  
**Storage**: N/A — local component state only (no persistence)  
**Testing**: Manual (dev server) — `npm run dev` on port 3000  
**Target Platform**: Web browser (desktop-first, responsive within `<main>`)  
**Project Type**: Next.js web application (App Router)  
**Performance Goals**: Standard page load; no specific targets  
**Constraints**: No new packages except `react-hook-form`; no modification of layout components  
**Scale/Scope**: 3 pages, ~16 new component files, ~3 mock data files, ~3 new type interfaces

---

## Constitution Check

> Constitution is a blank template (not yet configured for this project). No gates apply. Proceeding without violations.

---

## Project Structure

### Documentation (this feature)

```text
specs/002-html-pages-to-react/
├── plan.md              ← This file
├── research.md          ← Phase 0: Tech stack decisions & AntD mapping
├── data-model.md        ← Phase 1: TypeScript types & mock data schemas
├── data-model.md
└── tasks.md             ← Phase 2 output (via /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── types/
│   └── index.ts                          ← MODIFY: add GasEntry, MaintenanceRecord,
│                                              ServiceReminder, MaintenanceStatus,
│                                              EmptyStateProps, StatusBadgeProps
│
├── data/
│   ├── mockGasConsumption.ts             ← NEW: mock entries, quickStats, SVG chart points
│   ├── mockMaintenanceLog.ts             ← NEW: mock records, maintenance stats
│   └── mockServiceReminders.ts           ← NEW: mock reminder rows
│
├── components/
│   ├── ui/
│   │   ├── EmptyState.tsx                ← NEW (Server): shared empty state card
│   │   └── StatusBadge.tsx               ← NEW (Server): Completed/Upcoming/Overdue tag
│   │
│   ├── gas-consumption/
│   │   ├── PageHeader.tsx                ← NEW (Server): title + period toggle wrapper
│   │   ├── PeriodToggle.tsx              ← NEW (Client): Monthly/Yearly toggle buttons
│   │   ├── AddEntryForm.tsx              ← NEW (Client): react-hook-form date/km/liters
│   │   ├── EfficiencyChart.tsx           ← NEW (Server): inline SVG chart
│   │   ├── ConsumptionHistoryTable.tsx   ← NEW (Client): table + delete functionality
│   │   ├── ProTipCard.tsx                ← NEW (Server): static tip card
│   │   └── QuickStatsCard.tsx            ← NEW (Server): total km/liters + progress bar
│   │
│   ├── maintenance-log/
│   │   ├── StatsOverview.tsx             ← NEW (Server): 3 stat cards row
│   │   ├── StatCard.tsx                  ← NEW (Server): individual stat card
│   │   ├── MaintenanceTable.tsx          ← NEW (Client): table + delete functionality
│   │   ├── AddMaintenanceForm.tsx        ← NEW (Client): react-hook-form modal/inline form
│   │   └── UpcomingReminderBanner.tsx    ← NEW (Server): alert banner with Schedule Now CTA
│   │
│   └── service-reminders/
│       ├── AddReminderForm.tsx           ← NEW (Client): react-hook-form service/date/notes
│       └── RemindersTable.tsx            ← NEW (Client): table + action buttons
│
└── app/
    └── (main)/
        ├── gas-consumption/
        │   └── page.tsx                  ← NEW (Server): assembles gas consumption components
        ├── maintenance-log/
        │   └── page.tsx                  ← NEW (Server): assembles maintenance log components
        └── service-reminders/
            └── page.tsx                  ← NEW (Server): assembles service reminder components
```

**Structure Decision**: Mirrors the existing `src/components/dashboard/` pattern — feature-scoped component folders under `src/components/<feature>/`, shared primitives under `src/components/ui/`, typed mock data under `src/data/`, pages in the `(main)` route group.

---

## Component Specification

### Shared UI (`src/components/ui/`)

| Component     | Props                                 | Type   | Notes                                    |
| ------------- | ------------------------------------- | ------ | ---------------------------------------- |
| `EmptyState`  | `message: string`, `icon?: ReactNode` | Server | Ant Design `Empty` or custom Card layout |
| `StatusBadge` | `status: MaintenanceStatus`           | Server | Ant Design `Tag` with color map          |

### Gas Consumption (`src/components/gas-consumption/`)

| Component                 | Props                                    | Type       | Notes                              |
| ------------------------- | ---------------------------------------- | ---------- | ---------------------------------- |
| `PageHeader`              | `vehicleName: string`                    | Server     | Title + subtitle + PeriodToggle    |
| `PeriodToggle`            | —                                        | **Client** | `useState` for active period       |
| `AddEntryForm`            | `onAdd: (entry: GasEntry) => void`       | **Client** | RHF; date/km/liters fields         |
| `EfficiencyChart`         | `points: ChartPoint[]`, `avgKmL: number` | Server     | Inline SVG only                    |
| `ConsumptionHistoryTable` | `initialEntries: GasEntry[]`             | **Client** | Local state; EmptyState when empty |
| `ProTipCard`              | —                                        | Server     | Fully static                       |
| `QuickStatsCard`          | `stats: QuickStats`                      | Server     | Total km/liters + progress bar     |

### Maintenance Log (`src/components/maintenance-log/`)

| Component                | Props                                                                                      | Type       | Notes                                  |
| ------------------------ | ------------------------------------------------------------------------------------------ | ---------- | -------------------------------------- |
| `StatCard`               | `label: string`, `value: string`, `unit: string`, `trend?: ReactNode`, `progress?: number` | Server     | Reusable for 3 stat cards              |
| `StatsOverview`          | `stats: MaintenanceStats`                                                                  | Server     | Renders 3 `StatCard`s in a row         |
| `MaintenanceTable`       | `initialRecords: MaintenanceRecord[]`                                                      | **Client** | Local state; `StatusBadge`; EmptyState |
| `AddMaintenanceForm`     | `onAdd: (record: MaintenanceRecord) => void`                                               | **Client** | RHF inline form                        |
| `UpcomingReminderBanner` | `message: string`, `km: number`                                                            | Server     | Prominent alert banner                 |

### Service Reminders (`src/components/service-reminders/`)

| Component         | Props                                        | Type       | Notes                          |
| ----------------- | -------------------------------------------- | ---------- | ------------------------------ |
| `AddReminderForm` | `onAdd: (reminder: ServiceReminder) => void` | **Client** | RHF; service select/date/notes |
| `RemindersTable`  | `initialReminders: ServiceReminder[]`        | **Client** | Local state; EmptyState        |

---

## Ant Design Component Mapping

| HTML Prototype Element              | Production Equivalent                                                        |
| ----------------------------------- | ---------------------------------------------------------------------------- |
| Rounded card div with shadow/border | `<Card variant="outlined" style={{borderRadius:16}}>`                        |
| `<table>`                           | `<Table dataSource={...} columns={...} rowKey="id">`                         |
| `<form>`                            | RHF `<form>` + AntD `<Input>`, `<Select>`, `<DatePicker>` via `<Controller>` |
| Primary button                      | `<Button type="primary" style={{backgroundColor:COLORS.primary}}>`           |
| Status pill span                    | `<StatusBadge status={...}>` → `<Tag color={...}>`                           |
| `<h1/h2/h3>`                        | `<Typography.Title level={...}>`                                             |
| `<p>`, body text                    | `<Typography.Text>`                                                          |
| Progress bar div                    | `<Progress percent={...} showInfo={false} strokeColor={COLORS.primary}>`     |
| SVG chart                           | `<EfficiencyChart>` → inline `<svg>` JSX                                     |
| Empty table state                   | `<EmptyState message={...}>`                                                 |

---

## Verification Plan

### Install Step

```bash
cd i:\Coding\Work\autopilot-refactor
npm install react-hook-form
```

### Build Verification

```bash
npm run build
```

Expected: Zero TypeScript errors, zero build warnings related to new files.

### Dev Server Manual Verification

```bash
npm run dev
# Open http://localhost:3000
```

Manual test checklist (performed in browser):

| Step | Action                                  | Expected                                                                                  |
| ---- | --------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1    | Navigate to `/gas-consumption`          | Page renders fully: header, form card, chart card, history table, pro tip, quick stats    |
| 2    | Navigate to `/maintenance-log`          | Page renders: 3 stat cards, service history table, upcoming reminder banner               |
| 3    | Navigate to `/service-reminders`        | Page renders: add reminder form card, upcoming reminders table                            |
| 4    | Submit Add Entry form with empty fields | Validation errors appear on all required fields; no new row added                         |
| 5    | Submit Add Entry form with valid data   | New row appears at top of Consumption History table; form resets                          |
| 6    | Click delete on a table row             | Row is removed from the table                                                             |
| 7    | Remove all rows from any table          | `EmptyState` component appears in place of the table                                      |
| 8    | Confirm layout consistency              | Sidebar and Navbar remain visible and unchanged on all three pages                        |
| 9    | Check StatusBadge rendering             | Completed=green, Upcoming=amber, Overdue=red (add test rows via form or modify mock data) |
