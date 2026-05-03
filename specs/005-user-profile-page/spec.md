# Feature Specification: User Profile Page

**Feature Branch**: `005-user-profile-page`  
**Created**: 2026-05-02  
**Status**: Draft  
**Input**: User description: "create a profile page that matches the design, this page should have personal information fields , and vehicle information fields. and a Button of adding more vehicles. and selecting the primary /default one."

## Clarifications

### Session 2026-05-02
- Q: How should the user and vehicle data be persisted in this implementation? → A: Mock Persistence (LocalStorage or mock JSON server).
- Q: How should profile/car images be handled? → A: Local Upload (Base64) for Cars only; no personal profile images.
- Q: What happens if a user tries to delete the Primary vehicle? → A: Deletion is blocked; the user must assign a different vehicle as Primary first.
- Q: Should license plates be unique per user? → A: Warning only (non-blocking).
- Q: What interaction toggles the Primary vehicle? → A: Explicit "Set as Default" button on non-primary vehicle cards.






## User Scenarios & Testing *(mandatory)*

### User Story 1 - Manage Personal Information (Priority: P1)

As a user, I want to view and update my personal details so that my profile remains accurate.

**Why this priority**: Essential for identity management and contacting the user for service alerts.

**Independent Test**: Can be fully tested by updating a name or phone number and verifying the changes persist.

**Acceptance Scenarios**:

1. **Given** a logged-in user on the Profile page, **When** they update their name and save, **Then** the updated name is displayed across the application.
2. **Given** a logged-in user, **When** they enter an invalid email format, **Then** the system displays a clear validation error.

---

### User Story 2 - Manage Vehicle Fleet (Priority: P1)

As a vehicle owner, I want to add multiple vehicles to my profile and designate one as the primary vehicle so that I can manage my fleet easily.

**Why this priority**: Core functionality of the app revolves around tracking specific vehicles.

**Independent Test**: Can be fully tested by adding two vehicles, selecting the second as primary, and verifying the "Primary" tag moves correctly.

**Acceptance Scenarios**:

1. **Given** a user with one vehicle, **When** they click "Add Vehicle" and fill in the details, **Then** a new vehicle card/entry is added to their profile.
2. **Given** multiple vehicles, **When** the user clicks the "Set as Default" button on a non-primary vehicle, **Then** that vehicle becomes the primary, the button disappears from its card, and the "Primary" tag is displayed.


---

### User Story 3 - Consistent Premium Design (Priority: P2)

As a user, I want the profile page to look modern and professional so that I feel confident using the platform.

**Why this priority**: Aligns with the project's "Rich Aesthetics" and "Visual Excellence" goals.

**Independent Test**: Visual inspection against design system tokens (colors, typography, transitions).

**Acceptance Scenarios**:

1. **Given** the Profile page, **When** viewed on different screen sizes, **Then** the layout adjusts gracefully (responsive design).
2. **Given** interactive elements like buttons and inputs, **When** hovered or focused, **Then** they show subtle micro-animations or state changes.

---

### Edge Cases

- **No Vehicles**: How does the profile look when a user has deleted all vehicles or just signed up? (Should show an empty state or prompt to add first vehicle).
- **Incomplete Vehicle Data**: What happens if a user tries to save a vehicle with only a nickname? (Fields should have mandatory requirements like Plate Number or Model).
- **Duplicate Vehicles**: System SHOULD show a warning if a license plate is already registered to the user, but allow them to proceed if they choose.

- **Primary Deletion**: User tries to delete the primary vehicle. System should show an error message: "You cannot delete your primary vehicle. Please set another vehicle as primary first."


## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide fields for: Full Name, Email, and Phone Number. (Note: Personal profile images are excluded).
- **FR-002**: System MUST allow adding multiple vehicles with fields: Nickname, Make, Model, Year, License Plate, and an optional Car Image.

- **FR-003**: System MUST allow users to edit existing vehicle details.
- **FR-004**: System MUST allow users to delete a vehicle (with a confirmation prompt).
- **FR-010**: System MUST block the deletion of the "Primary" vehicle if the user has more than one vehicle. The user must designate a new Primary vehicle before deleting the current one.

- **FR-005**: System MUST support designating exactly one vehicle as "Primary/Default" using an explicit "Set as Default" button on secondary vehicles.

- **FR-006**: System MUST validate that mandatory fields (Name, Vehicle Model, Plate) are filled before saving.
- **FR-011**: System SHOULD display a warning if a user enters a license plate that already exists in their fleet, but MUST NOT block saving.

- **FR-007**: System MUST provide a "Save Changes" mechanism for personal information and individual vehicle updates.
- **FR-008**: System MUST persist data using a mock service (LocalStorage or mock JSON server) to ensure changes survive page refreshes.
- **FR-009**: System MUST support Base64 encoding for optional car image uploads.



### Key Entities *(include if feature involves data)*

- **User**: Represents the account holder (Name, Email, Phone).
- **Vehicle**: Represents a car owned by the user (Nickname, Make, Model, Year, License Plate, Car Image, Primary Status).


## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a new vehicle in under 30 seconds.
- **SC-002**: 100% of users can successfully toggle the primary vehicle status without instruction.
- **SC-003**: Page load time for the profile (with up to 5 vehicles) is under 800ms.
- **SC-004**: The design achieves a "Premium" score in visual consistency audits (matching existing dark mode/glassmorphism themes).
