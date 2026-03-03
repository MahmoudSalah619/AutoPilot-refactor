# Data Model & Interface Contracts

## Entities

### 1. User Authentication

The global state representation of a session as held by Zustand and the middleware cookie.

```typescript
export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  avatarUrl?: string; // Optional for navigation bar rendering
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (credentials: any) => Promise<void>; // Mock login action
  logout: () => void;
}
```

### 2. Dashboard Mock Data Models

Data abstractions explicitly replacing hardcoded HTML inside the dashboard views.

```typescript
// Statistic summary blocks explicitly typed for AntD Card integrations
export interface StatisticCard {
  id: string;
  title: string;
  value: string | number;
  trend: "up" | "down" | "neutral"; // Typically green/red styling in HTML
  trendValue: string; // e.g. "+15%"
}

// Recharts integration payloads extracted from raw graphical node references
export interface ChartDataPoint {
  name: string; // X-axis (e.g. Month "Jan", Day "Mon")
  value: number; // Primary metric
  secondaryValue?: number; // Optional secondary metric for dual-line charts
}

// Global wrap of the dashboard page context
export interface DashboardMockState {
  metrics: StatisticCard[];
  mainChart: {
    title: string;
    data: ChartDataPoint[];
  };
  recentActivities: {
    id: string;
    description: string;
    timestamp: string;
    status: "success" | "pending" | "failed";
  }[];
}
```

## State Transitions

1. **Unauthenticated Check**: Next.js Middleware verifies cookie presence. Missing -> redirect to `/login`.
2. **Login Simulation**: Client component submits dummy form -> `useAuthStore.login()` -> Validates -> Sets Next.js cookie (`auth_token`) -> Pushes client router to `/dashboard`.
3. **Logout**: User clicks logout in dashboard layout -> `useAuthStore.logout()` -> Deletes Next.js cookie -> Middleware catches next render or router manually redirects to `/login`.
