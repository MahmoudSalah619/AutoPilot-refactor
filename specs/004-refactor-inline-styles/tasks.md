---

description: "Task list for refactoring inline styles to CSS Modules"
---

# Tasks: Refactor Inline Styles to CSS Modules

**Input**: Design documents from `/specs/004-refactor-inline-styles/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and global theme setup

- [x] T001 Create `src/app/theme.css` with global color variables based on `src/lib/COLORS.ts`
- [x] T002 Update `src/app/layout.tsx` to import `theme.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: Setup phase must be complete before refactoring begins.

- [x] T003 [P] Verify `clsx` dependency is installed in `package.json`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Standardized Component Styling (Priority: P1) 🎯 MVP

**Goal**: Refactor core components and pages to use CSS Modules and targeting Ant Design internals.

**Independent Test**: Verify that inline styles are removed and CSS Modules are applied in the browser with visual parity.

### Implementation for User Story 1

- [x] T004 [P] [US1] Create `src/components/ui/StatusBadge.module.css` and refactor `src/components/ui/StatusBadge.tsx`
- [x] T005 [P] [US1] Create `src/components/ui/EmptyState.module.css` and refactor `src/components/ui/EmptyState.tsx`
- [x] T006 [P] [US1] Create `src/components/service-reminders/RemindersTable.module.css` and refactor `src/components/service-reminders/RemindersTable.tsx`
- [x] T007 [P] [US1] Create `src/components/service-reminders/AddReminderForm.module.css` and refactor `src/components/service-reminders/AddReminderForm.tsx`
- [x] T008 [P] [US1] Create `src/components/layout/Sidebar.module.css` and refactor `src/components/layout/Sidebar.tsx`
- [x] T010 [P] [US1] Create `src/app/(auth)/signup/signup.module.css` and refactor `src/app/(auth)/signup/page.tsx`
- [x] T011 [P] [US1] Create `src/app/(auth)/login/login.module.css` and refactor `src/app/(auth)/login/page.tsx`

**Checkpoint**: At this point, the primary UI components should be free of inline styles and follow the new styling standard.

---

## Phase 4: User Story 2 - Dynamic Class Management with Clsx (Priority: P2)

**Goal**: Ensure all conditional and multiple class names use the `clsx` utility for cleaner logic.

**Independent Test**: Trigger state changes (e.g., hover, active states, status changes) and verify correct classes are applied.

### Implementation for User Story 2

- [x] T012 [US2] Audit refactored components (from US1) with conditional logic and ensure `clsx` is used (especially `StatusBadge.tsx` and `Sidebar.tsx`)
- [x] T013 [US2] Refactor any remaining complex conditional styles in `src/components/gas-consumption/EfficiencyChart.tsx` using CSS Modules and `clsx`

**Checkpoint**: Dynamic styling logic is decoupled from component props and managed via `clsx`.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and cleaning

- [x] T014 [P] Verify removal of prioritized inline styles using `grep "style={{"` across `src/components` and `src/app`
- [x] T015 Run `npm run build` and `npm run lint` to ensure no regression or type errors
- [x] T016 Run manual visual parity check against the original design for all refactored pages
- [x] T017 Document any remaining inline styles (e.g., in `Recharts` components where strictly necessary) in `research.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3+)**: All depend on Foundational phase completion.
- **Polish (Final Phase)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Phase 2. No dependencies on other stories.
- **User Story 2 (P2)**: Primarily executed in parallel with US1 implementation.

### Parallel Opportunities

- All US1 refactoring tasks (T004-T011) can run in parallel as they target different files.
- Setup and Foundational tasks marked [P] can run in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 & 2 (Setup & Foundation).
2. Refactor `StatusBadge.tsx` and `EmptyState.tsx` (T004, T005).
3. **STOP and VALIDATE**: Test visual parity for these core UI elements.

### Incremental Delivery

1. Refactor components one by one, committing after each successful refactor and visual verification.
2. Ensure `clsx` is integrated during the US1 refactor for each component.
