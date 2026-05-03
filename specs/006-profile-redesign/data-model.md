# Data Model: Profile Redesign

## Entities

### UserProfile
Represents the account holder's extended information.
- `id`: `string` (UUID)
- `first_name`: `string`
- `last_name`: `string`
- `email`: `string`
- `phone`: `string`
- `address`: `string`
- `avatar_url`: `string` (URL)
- `member_since`: `string` (formatted date, e.g., "Oct 2023")
- `account_status`: `Active` | `Inactive`

### Vehicle
Represents a vehicle in the user's fleet.
- `id`: `string` (UUID)
- `make`: `string`
- `model`: `string`
- `year`: `number`
- `vin`: `string`
- `license_plate`: `string`
- `odometer`: `number`
- `last_service`: `string` (ISO Date)
- `software_version`: `string`
- `is_ev`: `boolean`
- `image_url`: `string` (URL)
- `is_primary`: `boolean`

## Relationships
- A **UserProfile** has many **Vehicles**.
- Only one **Vehicle** per UserProfile can have `is_primary: true` at any time.

## Validation Rules
- **Name**: Required, max 50 chars.
- **Email**: Valid email format.
- **Phone**: Valid phone format.
- **VIN**: Exactly 17 alphanumeric characters (Standard VIN length).
- **Year**: Between 1900 and current year + 1.
