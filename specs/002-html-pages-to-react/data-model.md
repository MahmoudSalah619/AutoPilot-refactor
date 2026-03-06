# Data Model: HTML Pages to React Migration

**Feature**: `002-html-pages-to-react`  
**Date**: 2026-03-06  
**Source**: `src/types/index.ts` (extend), `src/data/mockDashboard.ts` (pattern)

---

## New Types (extend `src/types/index.ts`)

### `GasEntry`

Represents a single fuel fill-up log entry.

```typescript
export interface GasEntry {
  id: string;
  date: string; // ISO date string, e.g. "2023-10-28"
  kilometers: number; // Distance driven since last fill-up
  liters: number; // Liters of fuel added
  efficiency: number; // Derived: kilometers / liters (km/L), pre-computed in mock data
}
```

**Validation rules** (react-hook-form):

- `date`: required
- `kilometers`: required, min: 0.1
- `liters`: required, min: 0.1

---

### `MaintenanceRecord`

Represents a completed or scheduled vehicle service entry.

```typescript
export type MaintenanceStatus = "Completed" | "Upcoming" | "Overdue";

export interface MaintenanceRecord {
  id: string;
  service: string; // e.g. "Tire Rotation & Balance"
  date: string; // ISO date string
  kilometers: number; // Odometer reading at service time
  intervalKm: number; // Recommended km interval between services
  costEGP: number; // Cost in Egyptian Pounds
  status: MaintenanceStatus;
  iconName: string; // Ant Design icon component name (string key for lookup map)
  iconColor: string; // CSS color string for the icon badge background
}
```

**Status color mapping** (used by `StatusBadge`):
| Value | Background | Text color |
|---|---|---|
| `'Completed'` | `rgba(16, 185, 129, 0.1)` (green-100) | `#10b981` (success) |
| `'Upcoming'` | `rgba(245, 158, 11, 0.1)` (amber-100) | `#f59e0b` (amber) |
| `'Overdue'` | `rgba(239, 68, 68, 0.1)` (red-100) | `#ef4444` (error) |

---

### `ServiceReminder`

Represents a scheduled service reminder.

```typescript
export interface ServiceReminder {
  id: string;
  service: string; // e.g. "State Inspection", "Oil Change"
  date: string; // ISO date string (reminder due date)
  notes: string; // Optional freeform notes (empty string if none)
  status: MaintenanceStatus; // Reuses same type as MaintenanceRecord
  iconName: string; // Ant Design icon component name
  iconColor: string; // CSS color for icon badge
}
```

**Validation rules** (react-hook-form):

- `service`: required (selected from dropdown)
- `date`: required

---

### `EmptyStateProps`

Props for the shared `EmptyState` component.

```typescript
export interface EmptyStateProps {
  message: string; // e.g. "No gas entries yet. Add your first fill-up above."
  icon?: React.ReactNode; // Optional Ant Design icon element
}
```

---

### `StatusBadgeProps`

Props for the shared `StatusBadge` component.

```typescript
export interface StatusBadgeProps {
  status: MaintenanceStatus;
}
```

---

## New Mock Data Files

### `src/data/mockGasConsumption.ts`

```
exports: mockGasEntries: GasEntry[]
  - 3 sample entries matching gas_consumption.html table rows
exports: quickStats: { totalKm: number; totalLiters: number; progressPercent: number }
exports: efficiencyChartPoints: { x: number; y: number; cx: number; cy: number }[]
  - SVG coordinate data matching the gas_consumption.html SVG path points
```

### `src/data/mockMaintenanceLog.ts`

```
exports: mockMaintenanceRecords: MaintenanceRecord[]
  - 3 sample records matching maintenance_log.html table rows
exports: maintenanceStats: { totalSpentEGP: number; nextServiceKm: number; currentOdometerKm: number; odometerProgressPercent: number }
```

### `src/data/mockServiceReminders.ts`

```
exports: mockServiceReminders: ServiceReminder[]
  - 3 sample reminders matching service_reminders.html table rows
```

---

## State Transitions

### Form submission (local state only)

```
[Initial state: entries = mockData[]]
  ↓ User fills form + submits (react-hook-form onSubmit)
[New entry prepended: entries = [newEntry, ...prevEntries]]
  ↓ Form resets (react-hook-form reset())
[Initial state with new entry at top]
```

### Delete action

```
[entries = [...n items]]
  ↓ User clicks delete on row
[entries = entries.filter(e => e.id !== targetId)]
```

### Empty state trigger

```
entries.length === 0 → render <EmptyState />
entries.length > 0  → render <Table dataSource={entries} />
```
