# Data Model: User Profile Page

## Entities

### User
Represents the account holder's personal information.

| Field | Type | Validation | Notes |
|-------|------|------------|-------|
| id | string (uuid) | Required | Internal identifier |
| fullName | string | min(2) | |
| email | string | email() | |
| phone | string | regex() | Optional/Format validated |

### Vehicle
Represents a car owned by the user.

| Field | Type | Validation | Notes |
|-------|------|------------|-------|
| id | string (uuid) | Required | Internal identifier |
| nickname | string | max(20) | |
| make | string | Required | |
| model | string | Required | |
| year | number | min(1900), max(now) | |
| licensePlate| string | Required | |
| carImage | string (Base64) | Optional | |
| isPrimary | boolean | Required | Exactly one must be true |

## State Management (Zustand)

```typescript
interface ProfileState {
  user: User;
  vehicles: Vehicle[];
  updateUser: (data: Partial<User>) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'isPrimary'>) => void;
  updateVehicle: (id: string, data: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => void;
  setPrimaryVehicle: (id: string) => void;
}
```

## Validation Rules
- **Plate Uniqueness**: Non-blocking warning if plate exists in `vehicles` array.
- **Primary Constraint**: `deleteVehicle` must throw error if `id` corresponds to the vehicle where `isPrimary === true` and `vehicles.length > 1`.
