# Tasks: HTML Pages to React Migration

**Input**: Design documents from `/specs/002-html-pages-to-react/`  
**Prerequisites**: [plan.md](./plan.md) · [spec.md](./spec.md) · [research.md](./research.md) · [data-model.md](./data-model.md)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story this task belongs to

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install the approved new dependency and extend shared types/data foundations used by all three pages.

- [x] T001 Install `react-hook-form` via `npm install react-hook-form` in project root _(already done)_
- [x] T002 Extend `src/types/index.ts` — add `MaintenanceStatus`, `GasEntry`, `MaintenanceRecord`, `ServiceReminder`, `EmptyStateProps`, `StatusBadgeProps` interfaces

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared UI primitives and mock data files required by ALL three pages. Must be complete before any user story phase begins.

**⚠️ CRITICAL**: No user story page can be built until T003–T008 are done.

- [x] T003 [P] Create `src/components/ui/EmptyState.tsx` — Server Component accepting `message: string` and optional `icon?: ReactNode`; renders an Ant Design `Empty`-style card matching the app's design system (white card, rounded, primary color accent, `COLORS.ts` tokens)
- [x] T004 [P] Create `src/components/ui/StatusBadge.tsx` — Server Component accepting `status: MaintenanceStatus`; renders an Ant Design `Tag` with three color variants: Completed (green `#10b981`), Upcoming (amber `#f59e0b`), Overdue (red `#ef4444`) using `COLORS.ts`
- [x] T005 [P] Create `src/data/mockGasConsumption.ts` — export `mockGasEntries: GasEntry[]` (3 rows from HTML), `quickStats` object, and `efficiencyChartPoints` SVG coordinate array
- [x] T006 [P] Create `src/data/mockMaintenanceLog.ts` — export `mockMaintenanceRecords: MaintenanceRecord[]` (3 rows from HTML) and `maintenanceStats` object
- [x] T007 [P] Create `src/data/mockServiceReminders.ts` — export `mockServiceReminders: ServiceReminder[]` (3 rows from HTML)
- [x] T008 Create `src/app/(main)/gas-consumption/`, `src/app/(main)/maintenance-log/`, and `src/app/(main)/service-reminders/` route directories (empty folders to confirm routing)

**Checkpoint**: Shared primitives and mock data ready — user story phases can now begin independently.

---

## Phase 3: User Story 1 — Gas Consumption Page (Priority: P1) 🎯 MVP

**Goal**: Deliver a fully functional `/gas-consumption` route with consumption history management, an efficiency trend chart, a quick stats sidebar, and a Pro Tip card.

**Independent Test**: Navigate to `http://localhost:3000/gas-consumption`. The page renders all sections inside the existing layout (Sidebar + Navbar visible). Submitting the Add Entry form with valid data adds a row to the table. Submitting with empty fields shows validation errors. Deleting all rows shows the `EmptyState` component.

### Implementation for User Story 1

- [x] T009 [P] [US1] Create `src/components/gas-consumption/EfficiencyChart.tsx` — Server Component rendering the inline SVG area chart using `efficiencyChartPoints` from mock data; preserves original path bezier curve and gradient fill from `gas_consumption.html`; displays `avgKmL: number` stat in the top-right
- [x] T010 [P] [US1] Create `src/components/gas-consumption/QuickStatsCard.tsx` — Server Component; renders Total KM, Total Liters stat rows and an Ant Design `Progress` bar using `quickStats` data; styled with `COLORS.primary` stroke
- [x] T011 [P] [US1] Create `src/components/gas-consumption/ProTipCard.tsx` — Server Component; fully static card matching the orange gradient "Pro Tip" design from HTML; uses `COLORS.primary` background token
- [x] T012 [P] [US1] Create `src/components/gas-consumption/PeriodToggle.tsx` — Client Component (`"use client"`); `useState` for `'Monthly' | 'Yearly'` active state; renders two styled Ant Design `Button` elements, active one uses `COLORS.primary` background
- [x] T013 [US1] Create `src/components/gas-consumption/AddEntryForm.tsx` — Client Component (`"use client"`); uses `react-hook-form` with `Controller` wrapping Ant Design `DatePicker` (date), `InputNumber` (km driven), `InputNumber` (liters); required-field validation on all three; `onAdd(entry: GasEntry)` callback prop; form resets on successful submit
- [x] T014 [US1] Create `src/components/gas-consumption/ConsumptionHistoryTable.tsx` — Client Component (`"use client"`); accepts `initialEntries: GasEntry[]`; local `useState` list; Ant Design `Table` with columns Date/Kilometres/Liters/Efficiency/Actions; delete button calls `filter`; renders `<EmptyState>` when list is empty; efficiency column formatted as `(km/liters).toFixed(1) km/L`
- [x] T015 [US1] Create `src/app/(main)/gas-consumption/page.tsx` — Server Component (no `"use client"`); imports mock data from `mockGasConsumption.ts`; assembles `PeriodToggle`, `AddEntryForm` + `ConsumptionHistoryTable` with shared state coordination, `EfficiencyChart`, `ProTipCard`, `QuickStatsCard`; layout uses Ant Design `Row`/`Col` grid matching the 3-col / 4-col structure from HTML

**Checkpoint**: `/gas-consumption` route fully renders and all interactive behaviors work (add entry, delete, empty state, validation).

---

## Phase 4: User Story 2 — Maintenance Log Page (Priority: P1)

**Goal**: Deliver a fully functional `/maintenance-log` route with a stats overview, filterable service history table, and an upcoming service reminder banner.

**Independent Test**: Navigate to `http://localhost:3000/maintenance-log`. Three stat cards render (Total Spent, Next Service, Current Odometer). The service history table shows 3 rows with correct `StatusBadge` colors. Edit/delete action buttons appear on row hover. The Upcoming Service Reminder banner is visible at the bottom. Deleting all rows shows `EmptyState`.

### Implementation for User Story 2

- [x] T016 [P] [US2] Create `src/components/maintenance-log/StatCard.tsx` — Server Component; accepts `label`, `value`, `unit`, optional `trend: ReactNode`, optional `progress?: number`; wraps Ant Design `Card` (rounded-2xl, minimal shadow); renders Ant Design `Progress` bar when `progress` is provided using `COLORS.primary`
- [x] T017 [P] [US2] Create `src/components/maintenance-log/StatsOverview.tsx` — Server Component; accepts `stats: MaintenanceStats`; renders 3 `StatCard` instances in an Ant Design `Row` (3-col grid) — Total Spent (green trend), Next Service (primary event), Current Odometer (progress bar at 90%)
- [x] T018 [P] [US2] Create `src/components/maintenance-log/UpcomingReminderBanner.tsx` — Server Component; renders the tinted primary-colored alert banner with icon, message text, and "Schedule Now" `Button`; uses `COLORS.primary` at 5% opacity background, 20% border
- [x] T019 [US2] Create `src/components/maintenance-log/MaintenanceTable.tsx` — Client Component (`"use client"`); accepts `initialRecords: MaintenanceRecord[]`; local `useState` list; Ant Design `Table` with columns Service (icon + name), Date, Kilometers, Interval, Cost (EGP), Status (`<StatusBadge>`), Actions (edit + delete icons revealed on row hover via CSS group/opacity); delete removes row; renders `<EmptyState>` when list is empty
- [x] T020 [US2] Create `src/app/(main)/maintenance-log/page.tsx` — Server Component; imports mock data from `mockMaintenanceLog.ts`; assembles `StatsOverview`, `MaintenanceTable`, `UpcomingReminderBanner`; layout is a vertical stack with spacing matching original HTML design

**Checkpoint**: `/maintenance-log` route fully renders with correct stats, functional table, status badges, and reminder banner.

---

## Phase 5: User Story 3 — Service Reminders Page (Priority: P2)

**Goal**: Deliver a fully functional `/service-reminders` route with a reminder creation form and an upcoming reminders management table.

**Independent Test**: Navigate to `http://localhost:3000/service-reminders`. The page header and subtitle render. The Add New Reminder form shows all fields (service type select, date, notes) with the Set Reminder button. Submitting with empty required fields shows validation errors. Valid submission adds a row to the Upcoming Reminders table and resets the form. Deleting all rows shows `EmptyState`.

### Implementation for User Story 3

- [x] T021 [P] [US3] Create `src/components/service-reminders/AddReminderForm.tsx` — Client Component (`"use client"`); uses `react-hook-form` with `Controller` wrapping Ant Design `Select` (service type with 5 options), `DatePicker` (reminder date), `Input` (notes, optional); required validation on service + date only; `onAdd(reminder: ServiceReminder)` callback prop; form resets on submit; layout is horizontal flex row on large screens (matching HTML `lg:flex-row`)
- [x] T022 [US3] Create `src/components/service-reminders/RemindersTable.tsx` — Client Component (`"use client"`); accepts `initialReminders: ServiceReminder[]`; local `useState` list; Ant Design `Table` with columns Service (icon + name), Date, Notes, Status (`<StatusBadge>`), Actions (three-dot menu button); delete via filter; renders `<EmptyState>` when empty; "View All History" footer link button
- [x] T023 [US3] Create `src/app/(main)/service-reminders/page.tsx` — Server Component; imports mock data from `mockServiceReminders.ts`; renders page title ("Service Reminders") + subtitle; assembles `AddReminderForm` + `RemindersTable` with shared `useState` coordination for adding new reminders to the table list; vertical stack layout

**Checkpoint**: `/service-reminders` route fully functional — form creates reminders, table manages them, empty state shown when list empties.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final consistency pass across all three pages and shared components.

- [x] T024 [P] Update `src/components/layout/Sidebar.tsx` — verify navigation links for all three new routes (`/gas-consumption`, `/maintenance-log`, `/service-reminders`) are present and point to correct hrefs using Next.js `<Link>` (do NOT modify sidebar styling or structure)
- [x] T025 [P] Visual consistency audit — review all three pages at `localhost:3000` side-by-side with HTML prototypes; verify card border-radius, typography scale (`Typography.Title` levels), and color tokens match; fix any divergences
- [x] T026 TypeScript compile check — run `npx tsc --noEmit` from project root; resolve any type errors across all new files
- [x] T027 [P] Verify `EmptyState` renders correctly on all three pages by temporarily setting mock data arrays to `[]` in each data file; confirm empty state message is contextual per page
- [x] T028 [P] Verify all three `StatusBadge` variants (Completed/Upcoming/Overdue) render visually by adding one record of each type to `mockMaintenanceLog.ts` and checking at `/maintenance-log`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 · **BLOCKS all page phases**
- **Phase 3 (US1 — Gas Consumption)**: Depends on Phase 2 only
- **Phase 4 (US2 — Maintenance Log)**: Depends on Phase 2 only · **can run in parallel with Phase 3**
- **Phase 5 (US3 — Service Reminders)**: Depends on Phase 2 only · **can run in parallel with Phases 3 & 4**
- **Phase 6 (Polish)**: Depends on Phases 3, 4, 5 complete

### User Story Dependencies

- **US1** (Gas Consumption): Independent after Foundational — no US2/US3 dependency
- **US2** (Maintenance Log): Independent after Foundational — shares `StatusBadge` and `EmptyState` from Phase 2
- **US3** (Service Reminders): Independent after Foundational — shares `StatusBadge` and `EmptyState` from Phase 2

### Parallel Opportunities

- T003, T004 can run in parallel (different files, no deps)
- T005, T006, T007 can run in parallel (different data files)
- T009, T010, T011, T012 can run in parallel within US1 (all Server Components with no inter-dependency)
- T016, T017, T018 can run in parallel within US2
- T021 can start as soon as Phase 2 is done (no US2 dependency)
- T024, T025, T027, T028 can run in parallel within Phase 6

---

## Parallel Example: User Story 1

```
# After Phase 2 completes, launch these in parallel:
T009: EfficiencyChart.tsx         ← SVG, no deps
T010: QuickStatsCard.tsx          ← static card, no deps
T011: ProTipCard.tsx              ← fully static, no deps
T012: PeriodToggle.tsx            ← client toggle, no deps

# Then sequentially:
T013: AddEntryForm.tsx            ← needs GasEntry type (T002) ✓
T014: ConsumptionHistoryTable.tsx ← needs EmptyState (T003), GasEntry type ✓
T015: page.tsx                    ← assembles T009–T014
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: T001, T002
2. Complete Phase 2: T003–T008
3. Complete Phase 3: T009–T015
4. **STOP and VALIDATE**: Open `http://localhost:3000/gas-consumption` — verify full page renders and all interactions work
5. Ship Gas Consumption page as MVP

### Incremental Delivery

1. **Foundation** (T001–T008) → shared primitives ready
2. **Gas Consumption** (T009–T015) → validate → deployable MVP
3. **Maintenance Log** (T016–T020) → validate → deployable v2
4. **Service Reminders** (T021–T023) → validate → deployable v3
5. **Polish** (T024–T028) → final consistency pass → production-ready

---

## Summary

| Phase                      | Tasks        | Story | Parallelizable          |
| -------------------------- | ------------ | ----- | ----------------------- |
| Phase 1: Setup             | T001–T002    | —     | No                      |
| Phase 2: Foundational      | T003–T008    | —     | T003–T007 [P]           |
| Phase 3: Gas Consumption   | T009–T015    | US1   | T009–T012 [P]           |
| Phase 4: Maintenance Log   | T016–T020    | US2   | T016–T018 [P]           |
| Phase 5: Service Reminders | T021–T023    | US3   | T021 [P]                |
| Phase 6: Polish            | T024–T028    | —     | T024,T025,T027,T028 [P] |
| **Total**                  | **28 tasks** |       |                         |
