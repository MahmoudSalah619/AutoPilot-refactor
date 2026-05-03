# Research: Profile Page Redesign

## decision: Styling Approach
- **Choice**: Hybrid of Ant Design components and CSS Modules (Sass).
- **Rationale**: The Constitution requires Ant Design for consistency, but the specific "AutoPilot Zen" aesthetic in the HTML template requires fine-grained control over gradients, shadows, and specific layouts that default Ant Design might not provide. CSS Modules will be used to bridge the gap while maintaining encapsulation.
- **Alternatives considered**: Tailwind CSS (Rejected as per project standards), Inline styles (Rejected by Constitution).

## decision: Mock Data Structure
- **Choice**: Centralized mock data file in `src/lib/mock-data.ts`.
- **Rationale**: Ensures consistency across components and simplifies the eventual transition to Supabase.
- **Data Model**:
  ```typescript
  interface UserProfile {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    avatar_url: string;
    member_since: string;
    account_status: 'Active' | 'Inactive';
  }

  interface Vehicle {
    id: string;
    make: string;
    model: string;
    year: number;
    vin: string;
    license_plate: string;
    odometer: number;
    last_service: string;
    software_version: string;
    is_ev: boolean;
    image_url: string;
    is_primary: boolean;
  }
  ```

## decision: Modal Management
- **Choice**: Use a single Zustand store `useProfileStore` to manage modal visibility states.
- **Rationale**: Provides a clean, centralized way to trigger modals from both the header and the tabs without prop drilling.
- **State**:
  ```typescript
  interface ProfileState {
    isEditProfileOpen: boolean;
    isChangePasswordOpen: boolean;
    isAddVehicleOpen: boolean;
    primaryVehicleId: string;
    setModal: (key: keyof ProfileState, value: boolean) => void;
    setPrimaryVehicle: (id: string) => void;
  }
  ```
