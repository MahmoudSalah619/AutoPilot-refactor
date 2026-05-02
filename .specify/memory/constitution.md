<!--
Sync Impact Report:
- Version change: N/A → 1.0.0
- List of modified principles:
  - [PRINCIPLE_1_NAME] → I. Clean Code & Readability
  - [PRINCIPLE_2_NAME] → II. Strict Project Structure
  - [PRINCIPLE_3_NAME] → III. Spec-Driven Development (SDD)
  - [PRINCIPLE_4_NAME] → IV. Type-Safe Integration
  - [PRINCIPLE_5_NAME] → V. Component Consistency (Ant Design)
- Added sections: Core Principles, Tech Stack & Tools, Quality Gates & Review
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md (✅ updated/aligned)
  - .specify/templates/spec-template.md (✅ updated/aligned)
  - .specify/templates/tasks-template.md (✅ updated/aligned)
- Follow-up TODOs: None
-->

# AutoPilot Refactor Constitution

## Core Principles

### I. Clean Code & Readability
Code must be self-documenting and follow SOLID principles. Maintain high readability through clear naming and consistent formatting. Avoid "clever" code that is hard to maintain.

### II. Strict Project Structure
Adhere to the established directory layout. Logic belongs in `src/lib`, UI components in `src/components`, and shared state in `src/store` (Zustand). Never mix concerns across directory boundaries.

### III. Spec-Driven Development (SDD)
No code is written without a prior specification in `specs/[###-feature]/spec.md` and an implementation plan in `specs/[###-feature]/plan.md`. Every task must be tracked in `tasks.md`.

### IV. Type-Safe Integration
Leverage TypeScript for all interfaces, especially when interacting with Supabase or external APIs. Use Zod or similar for runtime validation where necessary. No `any` types allowed.

### V. Component Consistency (Ant Design)
Use Ant Design components for consistent UI/UX. Customize themes via the provided design system rather than inline styles. Maintain accessibility standards.

## Tech Stack & Tools

- **Frontend**: Next.js 15+, React 19, Ant Design
- **State Management**: Zustand
- **Backend/Auth**: Supabase (via @supabase/ssr)
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Styling**: Sass (Vanilla CSS/Sass)
- **Tooling**: SpecKit for development workflow

## Quality Gates & Review

- All PRs must satisfy the "Constitution Check".
- Unit tests for core logic in `src/lib`.
- Performance monitoring for heavy charts and data processing.

## Governance

This constitution is the governing document for the AutoPilot Refactor project. All contributors must adhere to these principles. Amendments require a MINOR or MAJOR version bump and must be documented in the Sync Impact Report.

**Version**: 1.0.0 | **Ratified**: 2026-05-02 | **Last Amended**: 2026-05-02
