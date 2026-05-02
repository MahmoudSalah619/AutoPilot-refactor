# Implementation Plan: Refactor Inline Styles to CSS Modules

**Branch**: `004-refactor-inline-styles` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-refactor-inline-styles/spec.md`

## Summary

The primary goal is to remove inline `style` props from the codebase (prioritizing `src/components` and `src/app`) and replace them with CSS Modules. This includes refactoring third-party component props (like Ant Design's `bodyStyle`) and migrating global constants (like `COLORS`) to CSS Variables in a global stylesheet (`src/app/theme.css`).

## Technical Context

**Language/Version**: TypeScript 5+, Next.js 15+, React 19  
**Primary Dependencies**: Ant Design, `clsx`, CSS Modules  
**Storage**: N/A  
**Testing**: Manual visual parity checks, Build and Lint validation  
**Target Platform**: Web (Next.js)
**Project Type**: Web Application Refactoring  
**Performance Goals**: Zero visual/performance regression; slight improvement in component cleaniness  
**Constraints**: 100% visual parity; Zero inline styles in prioritized directories  
**Scale/Scope**: ~350+ style instances across `src/components` and `src/app`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **I. Clean Code & Readability**: Refactoring decouples presentation from logic.
- [x] **II. Strict Project Structure**: Styles follow the Next.js CSS Modules pattern.
- [x] **III. Spec-Driven Development (SDD)**: Spec is finalized with clarifications.
- [x] **IV. Type-Safe Integration**: N/A for CSS, but improves overall TSX safety.
- [x] **V. Component Consistency (Ant Design)**: Correctly uses library props by targeting them via CSS.

## Project Structure

### Documentation (this feature)

```text
specs/004-refactor-inline-styles/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (empty/N/A for this feature)
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (N/A)
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── (auth)/...
│   ├── theme.css        # New global variables
│   └── globals.css      # Existing globals
├── components/
│   ├── ui/
│   │   ├── StatusBadge.tsx
│   │   ├── StatusBadge.module.css
│   │   └── ...
│   └── ...
├── lib/
│   └── COLORS.ts        # Source for CSS variables (to be deprecated eventually)
└── ...
```

**Structure Decision**: Standard Next.js structure. CSS Modules reside in the same directory as their respective components. Global theme variables are centralized in `src/app/theme.css`.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
