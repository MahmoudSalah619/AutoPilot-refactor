---
description: "Task list for User Profile Page implementation"
---

# Tasks: User Profile Page

**Input**: Design documents from `/specs/005-user-profile-page/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: No explicit test request in spec.md; implementation focuses on feature delivery.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure for profile feature in src/app/profile and src/components/profile
- [x] T002 [P] Create validation schema file in src/lib/validations/profile.ts
- [x] T003 [P] Create empty store file in src/store/useProfileStore.ts


---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Implement Zod schemas for User and Vehicle in src/lib/validations/profile.ts
- [x] T005 Implement Zustand store with LocalStorage persistence in src/store/useProfileStore.ts
- [x] T006 [P] Create layout shell for profile page in src/app/profile/page.tsx using Ant Design Grid


**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Manage Personal Information (Priority: P1) 🎯 MVP

**Goal**: Allow users to view and update their personal details (Name, Email, Phone).

**Independent Test**: Navigate to /profile, update name, save, and refresh to verify persistence.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create Personal Information form component in src/components/profile/ProfileForm.tsx
- [x] T008 [US1] Integrate React Hook Form with ProfileForm.tsx using Zod schema
- [x] T009 [US1] Connect ProfileForm.tsx to Zustand store for data fetching and saving
- [x] T010 [US1] Add "Save Changes" button with success notification in src/components/profile/ProfileForm.tsx
- [x] T011 [US1] Render ProfileForm in src/app/profile/page.tsx


**Checkpoint**: User Story 1 is functional. Personal data can be managed.

---

## Phase 4: User Story 2 - Manage Vehicle Fleet (Priority: P1)

**Goal**: Allow users to add, edit, delete, and set a primary vehicle.

**Independent Test**: Add a vehicle, set it as primary, then try to delete it (should be blocked).

### Implementation for User Story 2

- [x] T012 [P] [US2] Create Vehicle card component in src/components/profile/VehicleCard.tsx
- [x] T013 [P] [US2] Create Add/Edit Vehicle modal component in src/components/profile/AddVehicleModal.tsx
- [x] T014 [US2] Implement Base64 image upload logic in src/components/profile/AddVehicleModal.tsx
- [x] T015 [US2] Implement "Set as Default" button logic in src/components/profile/VehicleCard.tsx
- [x] T016 [US2] Implement delete logic with primary vehicle block in src/components/profile/VehicleCard.tsx
- [x] T017 [US2] Implement duplicate license plate warning in src/components/profile/AddVehicleModal.tsx
- [x] T018 [US2] Render vehicle list and "Add Vehicle" button in src/app/profile/page.tsx


**Checkpoint**: User Story 2 is functional. Vehicle fleet can be managed.

---

## Phase 5: User Story 3 - Consistent Premium Design (Priority: P2)

**Goal**: Ensure the profile page matches the premium aesthetic with responsive design and micro-animations.

**Independent Test**: Resize browser to check responsiveness; hover over cards/buttons for transitions.

### Implementation for User Story 3

- [x] T019 [P] [US3] Add glassmorphism styles to profile cards in src/components/profile/VehicleCard.tsx
- [x] T020 [P] [US3] Implement hover transitions for all interactive elements in profile components
- [x] T021 [US3] Ensure responsive layout for vehicle list (Row/Col) in src/app/profile/page.tsx
- [x] T022 [US3] Apply global theme variables to profile components to match existing dashboard aesthetics


**Checkpoint**: All user stories functional with premium design.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation

- [x] T023 Code cleanup and prop-type/interface refinement across all profile components
- [x] T024 [P] Verify SC-003 (Load time) by simulating slow connections
- [x] T025 Run quickstart.md validation steps manually
- [x] T026 [P] Ensure "Primary" vehicle is visually highlighted with a badge


---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on T001-T003.
- **User Stories (Phase 3-5)**: Depend on Phase 2 completion. US1 and US2 can proceed in parallel. US3 depends on US1/US2 UI elements existing.
- **Polish (Phase 6)**: Depends on all user stories completion.

### Parallel Opportunities

- T002, T003 can run in parallel.
- T007 (US1) and T012, T013 (US2) can run in parallel.
- All tasks marked [P] are eligible for parallel execution.

---

## Implementation Strategy

### MVP First (User Story 1 & 2 Core)

1. Complete Setup and Foundational phases.
2. Complete US1 (Personal Info).
3. Complete US2 (Vehicle Fleet) without images first.
4. **STOP and VALIDATE**: Verify core fleet management works.
5. Add Image support and US3 (Design).

### Parallel Example: Setup & Foundation

```bash
# Setup files
Task: "Create project structure for profile feature in src/app/profile and src/components/profile"
Task: "Create validation schema file in src/lib/validations/profile.ts"
Task: "Create empty store file in src/store/useProfileStore.ts"

# Foundation
Task: "Implement Zod schemas for User and Vehicle in src/lib/validations/profile.ts"
Task: "Implement Zustand store with LocalStorage persistence in src/store/useProfileStore.ts"
```
