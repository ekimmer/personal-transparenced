# Fake Users for Development

## Overview

The fake user system allows you to test the application with different user roles without needing a backend API or real authentication.

## How to Use

### 1. Enable Fake User Mode

1. Look for the **Fake User Switcher** component in the bottom-left corner of the screen (only visible in development)
2. Toggle the switch to enable fake user mode
3. Select a role from the buttons:
   - **Alice (admin)** - Admin user
   - **Sarah (parent)** - Parent user
   - **John (tutor)** - Tutor user
   - **Alex (student)** - Student user

### 2. Switch Between Roles

Click any role button to instantly switch to that user. The app will:
- Update the user context
- Update the role
- Navigate to the appropriate dashboard
- Show role-specific data

### 3. Disable Fake User Mode

Toggle the switch off to return to normal authentication mode.

## Available Fake Users

### Admin User
- **Name**: Alice Admin
- **Email**: admin@test.com
- **Role**: admin
- **Company**: Test Company
- **Subscription**: Premium, Active

### Parent User
- **Name**: Sarah Parent
- **Email**: parent@test.com
- **Role**: parent
- **Subscription**: Standard, Active

### Tutor User
- **Name**: John Tutor
- **Email**: tutor@test.com
- **Role**: tutor
- **Subjects**: Math, Science
- **Hourly Rate**: $75
- **Subscription**: Premium, Active

### Student User
- **Name**: Alex Student
- **Email**: student@test.com
- **Role**: student
- **Grade**: 10th
- **Subscription**: Free, Active

## Technical Details

### Storage
- Fake user mode preference is stored in `localStorage` as `useFakeUsers`
- Current fake user role is stored as `fakeUserRole`
- Settings persist across page refreshes

### Integration
- Fake users are integrated into `AuthContext`
- When enabled, `AuthContext` uses fake users instead of API calls
- `UserContext` automatically updates when fake user changes
- Routes work normally with fake users

### Development Only
- Fake user system only works in development mode
- Automatically disabled in production builds
- Component is hidden in production

## Files

- `src/services/fakeUserService.js` - Fake user data and utilities
- `src/components/FakeUserSwitcher.jsx` - UI component for switching users
- `src/contexts/AuthContext.jsx` - Modified to support fake users

## Notes

- Fake users have all required fields for the application
- User data structure matches the API user model
- Fake users are verified and have active subscriptions
- You can modify fake user data in `fakeUserService.js` if needed

