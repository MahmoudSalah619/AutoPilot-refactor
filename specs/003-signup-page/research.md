# Research: Signup Page Implementation

**Feature**: 003-signup-page
**Date**: 2026-05-02

## 1. Auth Store Integration

### Decision
Add a `signup` method to the `AuthState` interface and implement a mock version in `useAuthStore`.

### Rationale
The project currently uses a mock authentication system in `useAuthStore.ts` that sets a dummy cookie. To maintain consistency and ensure the feature is testable without a live Supabase backend (matching the Login page's state), a mock signup is appropriate.

### Implementation Details
- Update `src/types/index.ts` to include `signup: (data: any) => Promise<void>`.
- Update `src/store/useAuthStore.ts` to implement `signup` by simulating a delay and setting the `auth_token` cookie.

---

## 2. Ant Design Form Validation (Password Confirmation)

### Decision
Use Ant Design's `dependencies` and a custom validator for the "Confirm Password" field.

### Rationale
Ant Design provides a built-in way to handle field dependencies. The `Confirm Password` field should depend on the `Password` field and re-validate whenever the `Password` field changes.

### Pattern
```javascript
<Form.Item
  name="confirm"
  label="Confirm Password"
  dependencies={['password']}
  rules={[
    { required: true, message: 'Please confirm your password!' },
    ({ getFieldValue }) => ({
      validator(_, value) {
        if (!value || getFieldValue('password') === value) {
          return Promise.resolve();
        }
        return Promise.reject(new Error('Passwords do not match!'));
      },
    }),
  ]}
>
  <Input.Password />
</Form.Item>
```

---

## 3. Directory Structure

### Decision
Place the page in `src/app/(auth)/signup/page.tsx`.

### Rationale
Aligns with the existing `src/app/(auth)/login/page.tsx` structure and Next.js App Router conventions.
