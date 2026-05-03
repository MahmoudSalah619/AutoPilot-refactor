# Implementation Plan: Profile Page Redesign

**Branch**: `006-profile-redesign` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/006-profile-redesign/spec.md`

## Summary
Redesign the user profile page to match the premium aesthetic of `profile_page.html`. This includes implementing a tabbed navigation system for Personal Information, Vehicle Fleet management, and Preferences. The redesign also covers associated modals for editing profiles and adding vehicles. Implementation will use Next.js 15, Ant Design, and CSS Modules, initially driven by mock data with local state for vehicle primary designation.

## Technical Context

**Language/Version**: TypeScript / Next.js 15+ / React 19  
**Primary Dependencies**: `antd`, `zustand`, `react-hook-form`, `zod`, `sass`  
**Storage**: Mock JSON (in `src/lib/mock-data.ts`)  
**Testing**: Manual visual regression against `profile_page.html`  
**Target Platform**: Web Browser (Desktop/Mobile)
**Project Type**: Web Application  
**Performance Goals**: Tab switching < 100ms  
**Constraints**: 100% visual parity with `profile_page.html`; adhere to Ant Design and CSS Module standards.  
**Scale/Scope**: Single page redesign with 3 tabs and 3 modals.

## Constitution Check

*GATE: Passed*

- **I. Clean Code**: Use functional components and clear naming.
- **II. Strict Project Structure**: UI in `src/components/profile`, mock data in `src/lib`, state in `src/store`.
- **III. SDD**: Spec and Plan strictly followed.
- **IV. Type-Safe Integration**: TypeScript interfaces defined in `src/types`.
- **V. Component Consistency**: Use Ant Design customized via CSS Modules.

## Project Structure

### Documentation (this feature)

```text
specs/006-profile-redesign/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Styling and data research
├── data-model.md        # User and Vehicle entities
├── quickstart.md        # Verification guide
└── checklists/          # Quality checklists
```

### Source Code (repository root)

```text
src/
├── app/
│   └── (main)/
│       └── profile/
│           └── page.tsx         # Page entry point
├── components/
│   ├── profile/
│   │   ├── ProfileHeader.tsx    # Header card with blur effects
│   │   ├── ProfileTabs.tsx      # Tab navigation wrapper
│   │   ├── PersonalInfoTab.tsx  # Tab content
│   │   ├── VehicleFleetTab.tsx  # Tab content
│   │   ├── PreferencesTab.tsx   # Tab content
│   │   └── modals/              # Redesigned modals
│   └── ui/                      # Shared UI components
├── store/
│   └── useProfileStore.ts       # Modal and Primary Vehicle state
├── lib/
│   └── mock-data.ts             # Initial data source
└── types/
    └── index.ts                 # Shared types
```

**Structure Decision**: Single project structure following the existing repository layout. Feature-specific components are grouped in `src/components/profile`.

## Complexity Tracking

*No violations.*
