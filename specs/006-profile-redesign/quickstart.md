# Quickstart: Profile Redesign

## Setup
1. Ensure the development server is running: `npm run dev`.
2. Navigate to `/profile` in your browser.

## Verification Steps
### 1. Visual Inspection
- Compare the rendered page with `profile_page.html`.
- Verify the sidebar layout and the top navigation bar.
- Check the profile header card for correct layout and blur effects.

### 2. Interaction Testing
- **Tabs**: Click through "Personal Information", "My Vehicles", and "Preferences". Ensure switching is instantaneous.
- **Set as Primary**: In the "My Vehicles" tab, click "Set as Primary" on a secondary vehicle. Verify that it moves to the top and the previous primary vehicle moves to the fleet list.
- **Modals**: Click "Edit Profile", "Change Password", or "Add Vehicle" and verify that the corresponding modal opens with the new design.

### 3. Responsive Check
- Open Browser DevTools and toggle the device toolbar.
- Verify the layout on Mobile (375px) and Tablet (768px).
- Ensure the sidebar collapses correctly and the top header adapts.

## Mock Data
Mock data is located at `src/lib/mock-data.ts`. You can modify this file to test different states (e.g., empty fleet).
