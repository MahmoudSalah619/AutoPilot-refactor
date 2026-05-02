---
description: "Task list for Signup Page implementation"
---

# Tasks: Signup Page

**Input**: Design documents from `specs/003-signup-page/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare the project for auth expansion

- [ ] T001 Initialize the task list and verify environment at repo root

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure for authentication

- [X] T002 Update AuthState interface to include signup method in `src/types/index.ts`
- [X] T003 [P] Implement mock signup action in `src/store/useAuthStore.ts`

**Checkpoint**: Foundation ready - store supports registration logic

---

## Phase 3: User Story 1 - Email Signup (Priority: P1) 🎯 MVP

**Goal**: Enable new users to create an account via email and password

**Independent Test**: Complete the signup form at `/signup` and verify redirect to `/dashboard` with active session

### Implementation for User Story 1

- [X] T004 [P] [US1] Create signup directory and page file in `src/app/(auth)/signup/page.tsx`
- [X] T005 [P] [US1] Implement Signup page background and layout (mirroring `src/app/(auth)/login/page.tsx`)
- [X] T006 [US1] Implement React Hook Form with Full Name, Email, and Password fields in `src/app/(auth)/signup/page.tsx`
- [X] T007 [US1] Add Confirm Password field with matching validation logic in `src/app/(auth)/signup/page.tsx`
- [X] T008 [US1] Implement form submission handler calling `authStore.signup` in `src/app/(auth)/signup/page.tsx`
- [X] T009 [US1] Add loading states and success redirect to `/dashboard` in `src/app/(auth)/signup/page.tsx`

**Checkpoint**: User Story 1 functional - Email signup works independently

---

## Phase 4: User Story 2 - Social Signup (Priority: P2)

**Goal**: Provide quick registration via Google

**Independent Test**: Click "Sign up with Google" and verify mock redirect to dashboard

### Implementation for User Story 2

- [X] T010 [P] [US2] Implement "Sign up with Google" button component in `src/app/(auth)/signup/page.tsx`
- [X] T011 [US2] Add mock handler for Google signup (paralleling login logic) in `src/app/(auth)/signup/page.tsx`

**Checkpoint**: User Story 2 functional - Social signup integrated

---

## Phase 5: User Story 3 - Navigation to Login (Priority: P3)

**Goal**: Enable seamless switching between Login and Signup flows

**Independent Test**: Toggle between `/login` and `/signup` using links

### Implementation for User Story 3

- [X] T012 [P] [US3] Add "Already have an account? Log In" link to footer in `src/app/(auth)/signup/page.tsx`
- [X] T013 [P] [US3] Update "Don't have an account? Sign Up" link in `src/app/(auth)/login/page.tsx` to point to `/signup`

**Checkpoint**: Navigation complete - Auth flow is fully linked

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and verification

- [X] T014 [P] Perform final visual audit to ensure 100% parity between Login and Signup designs
- [X] T015 Run validation steps defined in `specs/003-signup-page/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Foundational (Phase 2)**: MUST be complete before US1 (T004) can be fully tested.
- **User Stories (Phase 3-5)**: Can be implemented in parallel once Phase 2 is complete, but priority order (P1 -> P2 -> P3) is recommended for MVP delivery.

### Parallel Opportunities

- T003 (Store) and T004 (Page creation) can run in parallel.
- All tasks marked [P] can be executed simultaneously as they touch different files or logic blocks.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 2: Foundational (Store update).
2. Complete Phase 3: User Story 1 (Email Signup).
3. **VALIDATE**: Verify a new user can sign up and reach the dashboard.

### Incremental Delivery

1. Add Google Signup (US2).
2. Link the pages (US3).
3. Final polish.
