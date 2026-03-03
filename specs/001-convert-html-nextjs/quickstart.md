# HTML to Next.js - Quickstart Guide

This quickstart guide covers the steps specifically tailored for bootstrapping the Next.js environment and converting the HTML mockups.

## Prerequisites

1. **Node.js**: (v18.17+ recommended for Next.js App Router).
2. **Typescript**: Familiarity with strict typings used for interface tracking and AntD properties.

## Dependencies

The package incorporates the explicit libraries specified during `/speckit.clarify`:

```bash
# Project root requirements:
npm install next react react-dom
npm install antd @ant-design/cssinjs @ant-design/icons
npm install zustand recharts
npm install -D typescript @types/node @types/react @types/react-dom
```

## Local Development Lifecycle

To test visual fidelity and the simulated routing layout structures locally, boot up the environment:

```bash
# 1. Install all modules
npm install

# 2. Run the Next.js development server
npm run dev
```

Navigate to `http://localhost:3000` to interact with the unauthenticated landing page. Logins will set the mocked edge cookie.

## Best Practices for HTML Conversion Iteration

1. **Component Discovery**: Start at `/src/app/(public)/page.tsx` for parsing `landing.html`.
2. **Distinct App Layouts**: Identify the layout boundaries. `(auth)` should house minimal navigation setups for `/login`, whereas `(main)` will have globally persisting navbars imported from `dashboard.html`. Avoid putting sidebars in `page.tsx`. Use `layout.tsx` for persistent UI wrappers.
3. **Data Model Extraction**: Take lists, repeating chart data points, and tables from `dashboard.html` and move them into `src/data/mockDashboard.ts`. Bind them strongly against the `src/types/` exported models.
4. **ANTD Replacement**: When extracting raw HTML tags using `<div class="card">...</div>`, refactor into `<Card>` from `antd` when appropriate, dropping raw CSS styling layers if the UI toolkit matches requirements naturally.

## Resetting Authentication

Since authentication checks are bound to browser cookies natively, you can clear your cache or delete the specific `auth_token` mock cookie to force yourself back into the unauthenticated public route if needed for debugging `/login` resets.
