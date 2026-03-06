# Research: HTML Pages to React Migration

**Feature**: `002-html-pages-to-react`  
**Date**: 2026-03-06

## Decision 1: UI Component Library

**Decision**: Use Ant Design v6 components exclusively (not raw Tailwind CSS classes).

**Rationale**: The static HTML prototypes use Tailwind CSS for visual styling, but the production Next.js project has **zero Tailwind configuration** — no `tailwind.config.js`, no `@tailwind` directives in `globals.css`. The established stack uses Ant Design for interactive UI primitives (`Card`, `Table`, `Form`, `Button`, `Tag`, `Typography`, `Space`, `Statistic`). Tailwind classes would be dead/no-op in this project.

**Alternatives considered**:

- Porting Tailwind classes as-is → Rejected. No Tailwind PostCSS pipeline installed; classes would be inert.
- Adding Tailwind to the project → Rejected. FR-008 prohibits new packages; also conflicts with the existing Ant Design theming system.

---

## Decision 2: Styling Approach

**Decision**: Ant Design component `style` props for layout/spacing + SCSS Modules (`styles.module.scss`) for custom class overrides, mirroring the exact pattern in `src/components/layout/`.

**Rationale**: Every existing component uses either inline `style={}` props for dynamic styling or `.module.scss` for static reusable class names. The `COLORS.ts` constant file provides typed access to the design token palette (`#ec5b13` primary, greens/reds for status, etc.).

**Alternatives considered**:

- CSS Modules only → Acceptable, but the project mixes inline styles for AntD prop compatibility.
- CSS custom properties directly → Used in `globals.css`; accessible from SCSS modules via `var(--color-primary)`.

---

## Decision 3: Form Library

**Decision**: `react-hook-form` (to be installed).

**Rationale**: Explicitly approved in spec clarification (Q2). The project currently has no form library. `react-hook-form` is minimal, uncontrolled-input-based, and pairs cleanly with Ant Design form elements via `Controller` wrapper. No schema validation library (e.g., Zod/Yup) is in scope — only required-field validation per FR-014.

**Alternatives considered**:

- Ant Design's built-in `Form` + `Form.Item` validation → Viable but requires `useForm` from AntD, which diverges from the spec's explicit `react-hook-form` requirement.

---

## Decision 4: SVG Chart (Gas Consumption)

**Decision**: Inline SVG component in JSX, using the existing SVG path data from `gas_consumption.html`.

**Rationale**: FR-012 mandates no chart library for the efficiency trend chart. The prototype already contains a complete, visually faithful SVG path (cubic bezier + gradient). This can be extracted directly into a `EfficiencyChart.tsx` React component with hardcoded static path data matching the original HTML.

**Alternatives considered**:

- Recharts (already installed) → FR-012 explicitly prohibits using any chart library for this chart.

---

## Decision 5: Route Group Placement

**Decision**: All three new pages placed in `src/app/(main)/` route group.

**Rationale**: The `(main)` layout already provides the `Sidebar` and `Navbar` via Ant Design `Layout`. The three pages are authenticated-only sub-pages that naturally belong alongside `/dashboard`.

**Route map**:
| Page | File |
|---|---|
| Gas Consumption | `src/app/(main)/gas-consumption/page.tsx` |
| Maintenance Log | `src/app/(main)/maintenance-log/page.tsx` |
| Service Reminders | `src/app/(main)/service-reminders/page.tsx` |

---

## Decision 6: Server vs Client Component Split

**Decision**: Pages (`page.tsx`) are Server Components; interactive leaf components use `"use client"`.

**Rationale**: Confirmed in spec clarification Q1. Next.js 16 App Router defaults to Server Components. Pages can pass mock data directly as props. Only form components and interactive controls need `"use client"`.

**Client components**:

- `AddEntryForm.tsx` (Gas Consumption)
- `PeriodToggle.tsx` (Gas Consumption)
- `AddMaintenanceForm.tsx` (Maintenance Log)
- `AddReminderForm.tsx` (Service Reminders)

**Server components** (no directive needed):

- All `page.tsx` files
- `ConsumptionHistoryTable.tsx`, `MaintenanceTable.tsx`, `RemindersTable.tsx`
- `StatCard.tsx`, `ProTipCard.tsx`, `QuickStatsCard.tsx`
- `EfficiencyChart.tsx`, `EmptyState.tsx`, `StatusBadge.tsx`

---

## Decision 7: Ant Design Component Mapping

| HTML Element                                       | Ant Design Equivalent                                                |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| `<div class="...rounded-xl shadow-sm border...">`  | `<Card variant="outlined" style={{borderRadius:16}}>`                |
| `<table>`                                          | `<Table dataSource columns />`                                       |
| `<form>`                                           | RHF `<form>` with AntD Input/Select/DatePicker as DOM inputs         |
| `<button class="bg-primary">`                      | `<Button type="primary">` (with AntD primary color set to `#ec5b13`) |
| `<span class="...bg-green-100 text-green-700...">` | Custom `StatusBadge` component using `<Tag>`                         |
| `<h1/h2/h3>`                                       | `<Typography.Title level={...}>`                                     |
| `<p>`                                              | `<Typography.Text>`                                                  |
| `<input type="date">`                              | AntD `DatePicker` (already in antd v6)                               |
| `<select>`                                         | AntD `Select`                                                        |

> **Note**: `react-hook-form` wraps AntD inputs via `<Controller render={...}>` to bridge controlled/uncontrolled boundary.
