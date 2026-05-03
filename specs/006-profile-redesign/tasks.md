# Tasks: Profile Page Redesign

**Input**: Design documents from `/specs/006-profile-redesign/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Tests**: Manual visual validation per `quickstart.md`. No automated tests requested.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic data structure

- [x] T001 Define `UserProfile` and `Vehicle` interfaces in `src/types/index.ts`
- [x] T002 Create initial mock data set in `src/lib/mock-data.ts`
- [x] T003 [P] Create `useProfileStore` Zustand store in `src/store/useProfileStore.ts` for modal and fleet state


---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure and layout shell

- [x] T004 Define core layout styles and CSS variables in `src/components/profile/Profile.module.css`
- [x] T005 [P] Setup main page layout and responsive shell in `src/app/(main)/profile/page.tsx`


**Checkpoint**: Layout shell ready - components can now be added to the page.

---

## Phase 3: User Story 1 - View Profile Summary (Priority: P1) 🎯 MVP

**Goal**: Display the profile header card with user info and account status.

**Independent Test**: Verify the header card renders correctly at the top of `/profile` with mock user data.

### Implementation for User Story 1

- [x] T006 [P] [US1] Create `ProfileHeader.tsx` component in `src/components/profile/ProfileHeader.tsx`
- [x] T007 [US1] Integrate `ProfileHeader` into the profile page in `src/app/(main)/profile/page.tsx`
- [x] T008 [P] [US1] Implement redesigned `EditProfileModal.tsx` in `src/components/profile/modals/EditProfileModal.tsx`
- [x] T009 [P] [US1] Implement redesigned `ChangePasswordModal.tsx` in `src/components/profile/modals/ChangePasswordModal.tsx`


**Checkpoint**: User Story 1 (Profile Summary) is functional and testable.

---

## Phase 4: User Story 2 - Navigate Profile Tabs (Priority: P2)

**Goal**: Implement the tabbed navigation system for Personal Information and Preferences.

**Independent Test**: Verify that clicking tabs updates the content area without page reloads.

### Implementation for User Story 2

- [x] T010 [P] [US2] Create tab navigation component `ProfileTabs.tsx` in `src/components/profile/ProfileTabs.tsx`
- [x] T011 [P] [US2] Create `PersonalInfoTab.tsx` component in `src/components/profile/PersonalInfoTab.tsx`
- [x] T012 [P] [US2] Create `PreferencesTab.tsx` component in `src/components/profile/PreferencesTab.tsx`
- [x] T013 [US2] Integrate tabs and content panels into the main page in `src/app/(main)/profile/page.tsx`


**Checkpoint**: Tab navigation is functional between Personal and Preferences sections.

---

## Phase 5: User Story 3 - View Vehicle Fleet (Priority: P2)

**Goal**: Display the vehicle fleet with a primary vehicle focus and "Set as Primary" functionality.

**Independent Test**: Verify that the fleet list renders and the "Set as Primary" action updates the UI state.

### Implementation for User Story 3

- [x] T014 [P] [US3] Create `VehicleFleetTab.tsx` component in `src/components/profile/VehicleFleetTab.tsx`
- [x] T015 [US3] Implement "Set as Primary" action logic in the store `src/store/useProfileStore.ts`
- [x] T016 [US3] Add primary vehicle highlighting and fleet list to `src/components/profile/VehicleFleetTab.tsx`
- [x] T017 [P] [US3] Redesign `AddVehicleModal.tsx` in `src/components/profile/modals/AddVehicleModal.tsx`


**Checkpoint**: All user stories are now independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final visual refinements and responsive validation.

- [x] T018 [P] Adapt existing mobile navigation styling in `src/app/(main)/layout.tsx` to match the new redesign
- [x] T019 Run final visual validation against `profile_page.html` using the `quickstart.md` checklist


---

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1 (Setup)**: Blocks Phase 2 and all User Stories.
- **Phase 2 (Foundational)**: Blocks User Story integration.
- **User Stories (Phase 3-5)**: Can be implemented in priority order or in parallel once Phase 2 is complete.
- **Phase 6 (Polish)**: Depends on all user stories being complete.

### Parallel Opportunities
- T003 (Store) and T002 (Mock Data) can be done in parallel.
- T006, T008, T009 (US1 components/modals) can be done in parallel.
- T010, T011, T012 (US2 components) can be done in parallel.
- T014 and T017 (US3 components) can be done in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup and Foundational phases.
2. Implement Profile Header and integrating it into the page.
3. Validate the layout and visual aesthetic on `/profile`.
