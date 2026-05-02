# Quickstart: Signup Page

**Feature**: 003-signup-page
**Date**: 2026-05-02

## 1. Setup

Ensure the development server is running:
```bash
npm run dev
```

## 2. Navigation

Navigate to the signup page directly at `http://localhost:3000/signup` or click the "Sign Up" link on the Login page (after the link is updated).

## 3. Verification Steps

### Email Signup Flow
1. Open `/signup`.
2. Observe the background, glass card, and typography - they should match `/login`.
3. Fill in "Full Name", "Email Address", "Password", and "Confirm Password".
4. Try submitting with mismatched passwords - verify "Passwords do not match" error.
5. Try submitting with valid data.
6. **Success**: You should be redirected to `/dashboard` and see "Demo User" in the profile section.

### Social Signup Flow
1. Open `/signup`.
2. Click "Sign up with Google".
3. **Success**: Since this is mocked, it should follow the same redirect flow as email signup for now.

### Logic Verification
1. Open Browser DevTools > Application > Cookies.
2. Verify `auth_token` cookie exists after successful signup.
