# Feature Specification: Migrate HTML Pages to Modular React Components

**Feature Branch**: `002-html-pages-to-react`  
**Created**: 2026-03-06  
**Status**: Draft  
**Input**: User description: "I am migrating a static HTML project into my existing Next.js (App Router) structure. I need you to convert the following HTML content into clean, modular React components while adhering to the following strict constraints: Ignore Global Layout (Navbar/Sidenav already established). Only process the inner content of main/section tags. Ensure the resulting components fit within the existing <main> wrapper. Breakdown into small reusable components in @/components. Create a page.tsx for each route. Use TypeScript, functional arrow functions, className. No external packages. Files: gas_consumption.html, maintenance_log.html, service_reminders.html."

## Clarifications

### Session 2026-03-06

- Q: Should the new page and sub-components use Server Components or Client Components in the Next.js App Router? → A: Leaf Client Components only — `"use client"` on interactive leaf components (forms, toggles, delete/action buttons) only; page-level and container/wrapper components remain Server Components.
- Q: What scope of interactivity should the forms have? → A: Controlled inputs with local state and basic empty-field validation using `react-hook-form`; Add/Delete actions update local state only (no API persistence). `react-hook-form` is an explicitly approved external package for this feature.
- Q: What should be shown inside a table when there are no data entries? → A: Replace the entire table card content with a shared, reusable `EmptyState` component that matches the app's existing design system (colors, typography, iconography). Used consistently across all three pages.
- Q: Where should feature-specific components be co-located? → A: Under `@/components/<feature>/` (e.g., `src/components/gas-consumption/`, `src/components/maintenance-log/`, `src/components/service-reminders/`), consistent with the existing `src/components/` project convention.
- Q: How many status badge variants should be built for MaintenanceRecord and ServiceReminder? → A: Three variants — Completed (green), Upcoming (amber/yellow), Overdue (red) — all styled consistently with the app's design system.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Gas Consumption Page (Priority: P1)

As an authenticated user, I want to view and manage my vehicle's gas consumption data on a dedicated page, so that I can track fuel efficiency trends and add new entries.

**Why this priority**: Gas consumption is a primary financial and operational metric for vehicle owners and is a standalone, high-value feature.

**Independent Test**: Can be fully tested by navigating to `/gas-consumption`, verifying the page renders the Add Entry form, the Efficiency Trend chart, the Consumption History table, the Pro Tip card, and the Quick Stats card — all matching the source HTML design.

**Acceptance Scenarios**:

1. **Given** a user navigates to the Gas Consumption route, **When** the page loads, **Then** they see the page title "Gas Consumption," a period toggle (Monthly/Yearly), an Add New Entry form card, an Efficiency Trend SVG chart card, a Consumption History table, a Pro Tip card, and a Quick Stats card.
2. **Given** the Add New Entry form is visible, **When** the user sees it, **Then** it contains a date field, Km Driven field, Liters field, and an Add Entry button.
3. **Given** the Consumption History table is visible, **When** it renders, **Then** it displays columns: Date, Kilometers, Liters, Efficiency, and a delete action per row.
4. **Given** the Quick Stats card is visible, **When** it renders, **Then** it shows Total KM and Total Liters with a progress bar.

---

### User Story 2 - Maintenance Log Page (Priority: P1)

As an authenticated user, I want to view my vehicle's full service history and upcoming reminders on a dedicated maintenance log page, so that I can stay on top of scheduled services.

**Why this priority**: Maintenance tracking is critical for vehicle health and is a standalone page that can be developed, tested, and deployed independently.

**Independent Test**: Can be fully tested by navigating to `/maintenance-log`, verifying the stats overview cards, the Service History table, and the Upcoming Service Reminder banner all render correctly matching the source HTML.

**Acceptance Scenarios**:

1. **Given** a user navigates to the Maintenance Log route, **When** the page loads, **Then** they see three stats cards (Total Spent, Next Service, Current Odometer) and the Service History table.
2. **Given** the Service History table is visible, **When** it renders, **Then** it displays columns: Service, Date, Kilometers, Interval, Cost, Status, and row-level edit/delete actions that appear on hover.
3. **Given** the page loads, **When** the Upcoming Service Reminder banner renders, **Then** it shows a prominent notification with a "Schedule Now" button.
4. **Given** the page loads, **When** the user sees the table footer, **Then** there is an "Add Maintenance" button.

---

### User Story 3 - Service Reminders Page (Priority: P2)

As an authenticated user, I want to set and manage service reminders on a dedicated page, so that I never miss a scheduled maintenance task.

**Why this priority**: Service reminders are a supporting feature that depends on the same data model as the maintenance log but serves a distinct scheduling workflow, making it a lower but still important priority.

**Independent Test**: Can be fully tested by navigating to `/service-reminders`, verifying the Add New Reminder form (service type select, date, notes, submit) and the Upcoming Reminders table all render correctly.

**Acceptance Scenarios**:

1. **Given** a user navigates to the Service Reminders route, **When** the page loads, **Then** they see the page header ("Service Reminders"), a description subtitle, the Add New Reminder form card, and the Upcoming Reminders table.
2. **Given** the Add New Reminder form is visible, **When** it renders, **Then** it contains a Service Type dropdown (Oil Change, Tire Rotation, Brake Inspection, State Inspection, Battery Replacement), a Reminder Date field, a Notes field, and a Set Reminder button.
3. **Given** the Upcoming Reminders table is visible, **When** it renders, **Then** it displays columns: Service (with icon), Date, Notes, Status badge, and an action button per row.
4. **Given** any reminder row is visible, **When** completed, **Then** its status badge is displayed in green with the label "Completed."

---

### Edge Cases

- When no consumption/maintenance/reminder entries exist, a shared `EmptyState` component MUST replace the table card body, displaying a contextual icon and short message consistent with the app's design system.
- What happens when a user submits the Add Entry / Set Reminder form with empty fields? (Resolved by FR-014: `react-hook-form` validation prevents submission.)
- How does the layout adapt if the main content area is narrower than expected (responsiveness within the existing `<main>` wrapper)?
- What happens if the SVG chart has no data points to render? (Resolved: chart component renders an empty SVG area without crashing.)

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: System MUST render the Gas Consumption page at the route `/gas-consumption` with all sections from `gas_consumption.html`'s `<main>` content area.
- **FR-002**: System MUST render the Maintenance Log page at the route `/maintenance-log` with all sections from `maintenance_log.html`'s `<main>` content area.
- **FR-003**: System MUST render the Service Reminders page at the route `/service-reminders` with all sections from `service_reminders.html`'s `<main>` content area.
- **FR-004**: System MUST decompose each page's HTML into small, reusable TypeScript components placed in `@/components` subdirectories (e.g., `@/components/gas-consumption/`, `@/components/maintenance-log/`, `@/components/service-reminders/`).
- **FR-005**: System MUST create a `page.tsx` file for each route that imports and assembles the relevant sub-components.
- **FR-006**: All components MUST use functional arrow function syntax and TypeScript with explicit prop interfaces.
- **FR-007**: All HTML `class` attributes MUST be converted to `className` in JSX.
- **FR-008**: System MUST NOT introduce any new external NPM packages **with the explicit exception of `react-hook-form`**, which MUST be installed and used for all form components (Add Entry, Add Reminder).
- **FR-009**: System MUST NOT modify, replace, or regenerate the existing `layout.tsx`, `Navbar.tsx`, or `Sidebar.tsx` components.
- **FR-010**: All page components MUST render seamlessly inside the existing `<main>` wrapper provided by the established layout without layout breakage.
- **FR-011**: Static mock data (table rows, stat values, chart data points) from the source HTML MUST be extracted into separate TypeScript constant/data files (e.g., `data.ts`) co-located with each feature's components.
- **FR-012**: The Efficiency Trend chart in the Gas Consumption page MUST be implemented as an inline SVG matching the original design, using only built-in browser SVG capabilities (no chart library).
- **FR-013**: Only interactive leaf components (forms, period toggles, delete/action buttons) MUST be marked with `"use client"`. All page-level files (`page.tsx`) and non-interactive container/wrapper components MUST remain as React Server Components (no `"use client"` directive).
- **FR-014**: All form components (Add Gas Entry, Add Maintenance, Set Reminder) MUST be implemented using `react-hook-form` with at minimum empty-field validation. Successful submission MUST update the relevant local list state (add item to top of the displayed table); no API call or persistence is in scope.
- **FR-015**: A shared `EmptyState` component MUST be created at `@/components/ui/EmptyState.tsx`. It MUST accept a contextual `message` prop and an optional `icon` prop, and it MUST visually match the app's established design system (primary color palette, typography, rounded card style). It MUST be used on all three pages whenever the respective data list is empty.
- **FR-016**: A shared `StatusBadge` component MUST be created at `@/components/ui/StatusBadge.tsx`. It MUST render three distinct visual variants: **Completed** (green background/text), **Upcoming** (amber/yellow background/text), and **Overdue** (red background/text). The variant MUST be driven by the `status` prop value matching `MaintenanceRecord.status` and `ServiceReminder.status` types.

### Key Entities

- **GasEntry**: Represents a single fuel consumption log entry. Key attributes: `date`, `kilometers`, `liters`, `efficiency` (derived km/L).
- **MaintenanceRecord**: Represents a vehicle service history entry. Key attributes: `service`, `date`, `kilometers`, `interval`, `cost`, `status` (`'Completed'` green | `'Upcoming'` amber | `'Overdue'` red), `iconName`, `iconColor`.
- **ServiceReminder**: Represents a scheduled service reminder. Key attributes: `service`, `date`, `notes`, `status` (`'Completed'` green | `'Upcoming'` amber | `'Overdue'` red), `iconName`, `iconColor`.
- **EmptyState**: A shared presentation component. Key props: `message` (string — contextual empty message), `icon` (optional string — Material Symbol icon name). Renders in place of a table card body when the relevant list contains zero entries.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: All three pages render in the browser at their respective routes with 100% visual fidelity to the source HTML designs (verified by side-by-side comparison).
- **SC-002**: Each route's page content fits within the existing `<main>` wrapper without horizontal overflow, broken grid layouts, or missing UI sections.
- **SC-003**: No TypeScript compilation errors exist across all newly created component and page files.
- **SC-004**: No new external package is added to `package.json` as a result of this feature.
- **SC-005**: Each newly created component can be identified and tested independently without rendering the full page.
- **SC-006**: All hardcoded UI data is fully extracted into dedicated `data.ts` files, with zero raw data literals embedded inside JSX component markup.

## Assumptions

- The existing project uses Tailwind CSS (confirmed from `globals.css` and the source HTML files), so Tailwind classes can be used directly in `className` strings.
- The existing layout for authenticated routes (`/src/app/(main)/layout.tsx`) already provides the sidebar and navbar — new pages simply need to be added as children in the `(main)` route group.
- Routes will be: `/gas-consumption`, `/maintenance-log`, and `/service-reminders` within the `(main)` route group.
- The `material-symbols-outlined` icon font is already loaded globally in the project.
- Static (mock) data will be used for initial rendering; no backend integration is in scope for this feature.
