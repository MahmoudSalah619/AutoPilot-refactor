# Tasks: Convert HTML to React Web App

**Input**: Design documents from `/specs/001-convert-html-nextjs/`
**Prerequisites**: plan.md, spec.md, data-model.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Initialize strictly typed models in `src/types/index.ts` based on `data-model.md` interface contracts
- [x] T002 Implement `useAuthStore` in `src/store/useAuthStore.ts` using Zustand to manage mocked user sessions
- [x] T003 Set up Next.js root layout with Ant Design `ConfigProvider` globally in `src/app/layout.tsx`
- [x] T004 Build generic mocked dashboard data payloads in `src/data/mockDashboard.ts` based on HTML variables

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Construct Edge Route protection logic in root `middleware.ts` to check for dummy auth cookie

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Public Landing & Authentication Flow (Priority: P1) 🎯 MVP

**Goal**: As an unauthenticated user, I want to view the landing page and navigate to the login screen, so that I can learn about the application and securely log into my account.

**Independent Test**: Can be fully tested by attempting to access protected routes without logging in (should be redirected) and navigating the public pages freely.

### Implementation for User Story 1

- [x] T006 [P] [US1] Build the public Landing page component in `src/app/(public)/page.tsx` directly implementing `landing.html` designs
- [x] T007 [P] [US1] Create a minimal `(auth)` layout wrapping login bounds cleanly in `src/app/(auth)/layout.tsx`
- [x] T008 [US1] Build the Login UI mimicking `login.html` into `src/app/(auth)/login/page.tsx`
- [x] T009 [US1] Integrate the Login form submission securely against `useAuthStore` simulating the Next.js `auth_token` cookie redirect sequence

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Routing to protected spaces should hard block.

---

## Phase 4: User Story 2 - Protected Dashboard Experience (Priority: P1)

**Goal**: As an authenticated user, I want to view my dashboard with data visualizations and a consistent layout, so that I can monitor my information seamlessly without UI flickering during navigation.

**Independent Test**: Can be fully tested by logging in and observing that the navigation bars/sidebars remain persistent while the main content loads, matching the exact visual design provided.

### Implementation for User Story 2

- [x] T010 [P] [US2] Extract persistent sidebars and navbars from `dashboard.html` into `src/components/layout/Sidebar.tsx` and `src/components/layout/Navbar.tsx`
- [x] T011 [US2] Compose the `(main)` layout encapsulating the Sidebar/Navbar around children securely in `src/app/(main)/layout.tsx`
- [x] T012 [P] [US2] Rebuild dashboard Metric Cards wrapping ANTD `<Card>` components in `src/components/dashboard/MetricCard.tsx`
- [x] T013 [P] [US2] Rebuild Data Visualizations implementing Recharts responsive graphs in `src/components/dashboard/MainChart.tsx`
- [x] T014 [US2] Construct the `Dashboard` page dropping in all widgets and injecting the data from `src/data/mockDashboard.ts` into `src/app/(main)/dashboard/page.tsx`

**Checkpoint**: User Stories 1 AND 2 should both work independently. Logins route smoothly into a fast Dashboard UI layout without flickers.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T015 Ensure Logout pathways on the persistent dashboard correctly wipe cookies via Zustand and immediately redirect cleanly
- [x] T016 Visually assure Pixel-Perfect metrics against old static HTML pages across Desktop and Mobile break-points via browser tooling
- [x] T017 Clean up unused initial static `landing.html`, `login.html`, and `dashboard.html` files from project root

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately, binds baseline types and mocked datasets.
- **Foundational (Phase 2)**: Depends on Setup, creates Middleware route protection gates.
- **User Stories (Phase 3+)**: Setup routes, mock pages, UI translations logic. `US1` explicitly builds authentication UI bounds simulating the API while `US2` builds rendering targets for the dashboards UI bindings.
- **Polish (Final Phase)**: Final UX tests crossing story boundaries.

### Parallel Opportunities

- After T005 completes, User Story 1 (Landing/Auth flow elements) and User Story 2 (Isolated Layout / React UI extractions) can theoretically execute parallelly if data types correctly satisfy the `mockDashboard.ts` file initially structured in Phase 1 setup.
