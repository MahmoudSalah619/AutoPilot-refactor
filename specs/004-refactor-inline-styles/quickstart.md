# Quickstart: CSS Modules & Theme Variables

## Overview
This feature introduces a standardized way of styling components using CSS Modules and Global CSS Variables, replacing inline styles.

## 1. Using Global Theme Variables
All colors from `COLORS.ts` are now available as CSS variables in `src/app/theme.css`.

**Usage in CSS:**
```css
.myComponent {
  background-color: var(--primary-color);
  color: var(--text-secondary);
}
```

## 2. Creating a CSS Module
For a component `MyComponent.tsx`, create `MyComponent.module.css` in the same directory.

**MyComponent.module.css:**
```css
.container {
  padding: 16px;
  border-radius: 8px;
}

.isActive {
  border: 1px solid var(--primary-color);
}
```

**MyComponent.tsx:**
```tsx
import clsx from 'clsx';
import styles from './MyComponent.module.css';

export const MyComponent = ({ active }) => (
  <div className={clsx(styles.container, active && styles.isActive)}>
    Content
  </div>
);
```

## 3. Targeting Ant Design Components
To target internal parts of an AntD component (like the body of a Card):

**Card.module.css:**
```css
.customCard :global(.ant-card-body) {
  padding: 0;
}
```

## 4. Refactoring Tooling
Use search and replace with regex `style=\{\{.*?\}\}` to find inline styles to migrate.
