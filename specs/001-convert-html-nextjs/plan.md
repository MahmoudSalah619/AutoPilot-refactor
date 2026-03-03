# Implementation Plan: Convert HTML to React Web App

**Branch**: `001-convert-html-nextjs` | **Date**: 2026-03-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-convert-html-nextjs/spec.md`

## Summary

Convert provided HTML/CSS files (landing.html, login.html, dashboard.html) into a functional Next.js App Router application using Ant Design for UI, Zustand for state management, and fully mocked static data and authentication routing. The objective is to match the HTML design pixel-perfectly while architecting for future real API integration.

## Technical Context

**Language/Version**: TypeScript  
**Primary Dependencies**: Next.js (App Router), Ant Design (ANTD), Zustand, Recharts
**Storage**: N/A (Mocked JSON Data + Cookie for Auth state)  
**Testing**: Development mode browser testing (Routing/UI visual fidelity)  
**Target Platform**: Web Browser
**Project Type**: Next.js Web Application
**Performance Goals**: Fast Next.js transition without full re-render of layouts
**Constraints**: Pixel-perfect translation of original HTML files
**Scale/Scope**: Initial setup of 3 pages (Landing, Login, Dashboard) with Mock Data

## Constitution Check

_GATE: Passed_

No strict overrides detected in constitution. Applying standard Next.js App Router best practices.

## Project Structure

### Documentation (this feature)

```text
specs/001-convert-html-nextjs/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── (public)/
│   │   └── page.tsx        # Landing Page
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   └── login/
│   │       └── page.tsx    # Login Page
│   ├── (main)/
│   │   ├── layout.tsx      # Persistent navbar/sidebar
│   │   └── dashboard/
│   │       └── page.tsx    # Dashboard Page
│   └── layout.tsx          # Root layout (AntD ConfigProvider)
├── components/
│   ├── layout/             # Sidebar, Navbar, Footer
│   ├── dashboard/          # Charts, Stat cards
│   └── ui/                 # HTML wrappers/general UI components
├── store/
│   └── useAuthStore.ts     # Zustand store
├── lib/
│   └── utils.ts            # Formatting/helper functions
├── data/
│   └── mockDashboard.ts    # JSON/JS mock data
└── types/                  # TS interfaces
middleware.ts               # Protect routes -> redirect to /login
```

**Structure Decision**: Leveraging Next.js App Router with Route Groups `(public)`, `(auth)`, and `(main)` to provide isolated layouts for distinct parts of the application without leaking navigation bars to auth endpoints. Separate folders for `store/`, `data/mock/`, and `types/` cleanly segment global state, static test data, and models.

## Complexity Tracking

N/A
