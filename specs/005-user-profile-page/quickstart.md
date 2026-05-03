# Quickstart: User Profile Page

## Overview
This feature adds a comprehensive profile and vehicle management interface to the AutoPilot application.

## Development Setup

1. **Feature Branch**: Ensure you are on `005-user-profile-page`.
2. **Persistence**: The implementation uses `zustand/middleware/persist`. Clearing LocalStorage will reset the profile data.
3. **Icons**: Uses `Ant Design Icons`.

## Key Actions

### 1. Update Personal Info
- Navigate to `/profile`.
- Modify fields in the "Personal Information" section.
- Click **Save Changes**.

### 2. Add a Vehicle
- Click the **Add Vehicle** button (opens a modal).
- Fill in mandatory fields: Make, Model, License Plate.
- (Optional) Upload a car image.
- Click **Save**.

### 3. Set Primary Vehicle
- Locate the vehicle card you wish to make default.
- Click the **Set as Default** button.
- Note: This button only appears on non-primary vehicles.

### 4. Delete a Vehicle
- Click the **Delete** (trash) icon on a vehicle card.
- Confirm the deletion.
- Note: You cannot delete the primary vehicle; switch primary first.

## Components Involved
- `src/app/profile/page.tsx`: Main page container.
- `src/components/profile/ProfileForm.tsx`: Personal details form.
- `src/components/profile/VehicleCard.tsx`: Individual vehicle display.
- `src/components/profile/AddVehicleModal.tsx`: Form for new vehicles.
- `src/store/useProfileStore.ts`: Zustand store for persistence.
