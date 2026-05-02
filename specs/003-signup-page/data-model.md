# Data Model: Signup Page

**Feature**: 003-signup-page
**Date**: 2026-05-02

## 1. Local State (Form Data)

### SignupFormValues
Data structure for the signup form inputs.

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| name | string | Required | Full Name of the user |
| email | string | Required, Email Format | User's primary contact email |
| password | string | Required, Min 8 chars | User's chosen password |
| confirmPassword | string | Required, Matches password | Password confirmation |

## 2. Shared State (Auth Store)

### AuthState (Update)
The existing `AuthState` in `src/types/index.ts` will be expanded.

| Method | Arguments | Returns | Description |
|--------|-----------|---------|-------------|
| signup | `credentials: any` | `Promise<void>` | Creates a new user session (mocked) |

## 3. Persistent Entities

### User (Existing)
The user entity stored in the session/database.

| Field | Type | Description |
|-------|------|-------------|
| id | string | Unique identifier |
| email | string | Registered email |
| name | string | User's full name |
| role | 'user' \| 'admin' | User permissions role |
| avatarUrl | string | Optional profile image URL |
