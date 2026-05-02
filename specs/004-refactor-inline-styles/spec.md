# Feature Specification: Refactor Inline Styles to CSS Modules

**Feature Branch**: `004-refactor-inline-styles`  
**Created**: 2026-05-02
**Status**: Draft  
**Input**: User description: "clean the project from inline styling. i want to create css file for each page or component to hold the styling instead of inline. you can use Clsx."

## Clarifications

### Session 2026-05-02
- Q: Do you want to refactor the entire project in a single pass, or should we prioritize specific high-impact areas first? → A: Option B - Focus on `src/components` and `src/app` first.
- Q: For third-party components (like Ant Design), should we move even library-specific props (like `bodyStyle`) into CSS Modules? → A: Option A - Full Migration (target internal classes if necessary).
- Q: Should we migrate the `COLORS` object values to CSS Variables in a global stylesheet? → A: Option A - Global CSS Variables (e.g., `:root { --primary-color: #... }`).




## User Scenarios & Testing *(mandatory)*

### User Story 1 - Standardized Component Styling (Priority: P1)

As a developer, I want all component styles to be defined in dedicated CSS Module files rather than inline `style` props, so that the codebase is easier to maintain and read.

**Why this priority**: Inline styles clutter the TSX/JSX logic and make it difficult to reuse styles or apply global theme changes. Moving to CSS Modules is the standard approach for Next.js projects.

**Independent Test**: Can be tested by inspecting the DOM in the browser to ensure classes are applied and by verifying the absence of `style` attributes on the refactored elements.

**Acceptance Scenarios**:

1. **Given** a component with inline styles (e.g., `RemindersTable.tsx`), **When** refactored, **Then** all `style={{...}}` props are removed and replaced with `className={styles.xxx}`.
2. **Given** a new `.module.css` file, **When** imported into the component, **Then** the styles defined in the file are correctly applied to the elements.

---

### User Story 2 - Dynamic Class Management with Clsx (Priority: P2)

As a developer, I want to use the `clsx` utility to manage conditional and multiple class names, so that the logic for applying styles remains clean and predictable.

**Why this priority**: Some inline styles might be conditional. `clsx` provides a clean API for handling these cases without string concatenation or complex template literals.

**Independent Test**: Can be tested by triggering state changes that affect styling (e.g., a status change) and verifying that the correct classes are added/removed.

**Acceptance Scenarios**:

1. **Given** a component with conditional styling, **When** refactored using `clsx`, **Then** the logic for switching classes is clear and correctly reflected in the UI.

---

### Edge Cases

- **Dynamic Values from JS**: Some inline styles might use dynamic values (e.g., `borderBottom: '1px solid ' + COLORS.border.default`). These should be handled by either CSS variables passed via inline style (only for the variable itself) or by defining specific classes if the values are from a fixed set.
- **Third-party Components**: Some Ant Design or other library components might require specific `style` or `bodyStyle` props. These should be carefully refactored to use classes where possible, or documented if inline is mandatory.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST remove all inline `style` props (and third-party equivalents like `bodyStyle`, `headStyle`) from custom components in `src/components` and pages in `src/app`.

- **FR-002**: System MUST create a corresponding `[ComponentName].module.css` file for every component that currently uses inline styles.

- **FR-003**: System MUST use `clsx` for combining multiple or conditional class names.
- **FR-004**: System MUST maintain visual parity with the existing UI; no layout or visual changes should occur as a result of this refactoring.
- **FR-005**: System MUST migrate all `COLORS` constant values to CSS Variables in a global stylesheet (e.g., `src/app/theme.css`) to be used across all CSS Modules.


### Key Entities *(include if feature involves data)*

- **CSS Modules**: Scoped CSS files that prevent class name collisions.
- **Clsx**: Utility for constructing `className` strings conditionally.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Reduction of `style={{` occurrences in the `src/` directory by at least 90% (excluding cases where dynamic runtime calculations are strictly necessary).
- **SC-002**: 100% of refactored components have an associated `.module.css` file.
- **SC-003**: Zero visual regressions (verified via manual comparison or visual testing if available).
- **SC-004**: All refactored components successfully pass build and lint checks.
