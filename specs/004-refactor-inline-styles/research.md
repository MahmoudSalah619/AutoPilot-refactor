# Research: Inline Styles Refactor to CSS Modules

## Decision: Ant Design Internal Targeting
**Decision**: Use `:global` selectors within `.module.css` to target internal Ant Design classes when props like `bodyStyle` or `headStyle` are used.
**Rationale**: This keeps the component code clean while still allowing targeted styling of the library's internal DOM structure.
**Alternatives considered**: 
- Keeping them inline: Rejected to maintain a truly "clean" codebase as per spec.
- Using `styled-components`: Rejected to stick with vanilla CSS/CSS Modules as per project tech stack.

## Decision: Global Theme Management
**Decision**: Create a `src/app/theme.css` file that defines CSS variables on `:root`. These variables will be derived from the existing `COLORS.ts`.
**Rationale**: Standardizes color usage across all CSS Modules and allows for future theme swapping (e.g., dark mode) without touching every component.
**Alternatives considered**: 
- Importing JS variables into CSS (requires SASS or specific loader): Rejected to keep build simple.

## Decision: Clsx Usage Pattern
**Decision**: Use `clsx` for all conditional classes.
**Pattern**: `className={clsx(styles.base, condition && styles.active)}`
**Rationale**: Cleanest and most predictable way to handle multiple classes in Next.js.

## Decision: Migration Strategy (Automation)
**Decision**: Use a manual refactoring approach for complex components and a regex-assisted approach for simple ones.
**Regex for finding targets**: `style=\{\{.*?\}\}`
**Rationale**: Large number of instances require a systematic search.
