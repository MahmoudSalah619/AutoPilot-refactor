# Research: User Profile Page

## Decisions & Rationale

### Decision 1: LocalStorage Persistence with Zustand
**Rationale**: Since the requirement is "Mock Persistence" that survives page refreshes, Zustand's `persist` middleware is the most efficient choice. It automatically handles serialization/deserialization to LocalStorage.
**Alternatives considered**: 
- Manual `useEffect` hooks: Too boilerplate-heavy and error-prone.
- Mock JSON Server: Requires an extra process running; LocalStorage is self-contained.

### Decision 2: Base64 Image Handling
**Rationale**: For a purely front-end mock, Base64 allows storing images directly within the JSON structure in LocalStorage. We will use the `FileReader` API for conversion.
**Alternatives considered**: 
- `URL.createObjectURL`: Not persistent across refreshes.
- Firebase/Supabase Storage: Out of scope for this mock requirement.

### Decision 3: Ant Design Component Selection
**Rationale**:
- **Personal Info**: `Form` with `Input` and `Button`.
- **Vehicle Fleet**: `List` or `Row/Col` with `Card` components for each vehicle.
- **Modals**: `Modal` for adding/editing vehicles to keep the profile page clean.
**Rationale**: Matches the "Premium" and "Consistent" design principles (Constitution Principle V).

## Best Practices

- **Form Validation**: Use `zodResolver` with `react-hook-form` for strict type-safety (Principle IV).
- **Responsive Design**: Use AntD's `Row` and `Col` with responsive breakpoints (`xs`, `sm`, `md`, `lg`) to ensure visual excellence (SC-004).
- **Performance**: Debounce save operations if using auto-save, though FR-007 specifies a "Save Changes" mechanism.
