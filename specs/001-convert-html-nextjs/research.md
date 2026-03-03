# Phase 0: Research & Architecture Decisions

This document summarizes the technological choices derived from the initial specification and clarification process for transforming HTML templates into a Next.js application.

## Decision 1: Next.js App Router Structure & Route Groups

- **Decision**: Use `(public)`, `(auth)`, and `(main)` route groups within the App Router (`/app`).
- **Rationale**: Next.js applications often suffer from layout flicker when common navigation structures wrap the entire app conditionally. Route groups allow us to strictly enforce an isolated, minimal `Layout` for `/login` and a comprehensive, persistent `Layout` with sidebars/navbars for `/dashboard` natively.
- **Alternatives Considered**: Using a single `layout.tsx` with conditional `if (pathname === '/login')` rendering, which is an anti-pattern in the App Router.

## Decision 2: Zustand for Authentication State

- **Decision**: Integrate `zustand` to create a globally accessible `useAuthStore`.
- **Rationale**: Zustand was explicitly requested by the stakeholder. It handles client-side state without the boilerplate of React Context or the overhead of Redux.
- **Alternatives Considered**: Context API, Redux.

## Decision 3: Extracted Static Mock Data & TypeScript Maps

- **Decision**: Data (charts content, metric cards) will be converted into strict TypeScript models and stored in `src/data/mockDashboard.ts`.
- **Rationale**: Embedding large static data nodes directly into JSX components results in deeply bloated React structures. Decoupling the data layer makes replacing the mock with a live API later trivial.
- **Alternatives Considered**: Leaving static data hardcoded into components (rejected during `/speckit.clarify`).

## Decision 4: Edge Middleware Integration

- **Decision**: Utilize Next.js `middleware.ts`.
- **Rationale**: To prevent unauthenticated users from seeing flashes of the dashboard before a client-side script runs, `middleware.ts` intercepts requests at the edge and enforces redirect paths safely based on a dummy authentication cookie.
- **Alternatives Considered**: Higher-Order Components (HOC) or `useEffect` checks loops mapping to flashes of unstyled content (FOUC) and security risks.
