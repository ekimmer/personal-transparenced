# Two-Factor Authentication - Testing Guide

## Pre-Testing Setup

### 1. Environment Configuration

Create/update your `.env` file with:

```env
VITE_2FA_ENCRYPTION_KEY=test-encryption-key-change-in-production
```

### 2. Database Migration

Run the 2FA migration:

```bash
cd supabase
supabase db push

# Or if using local Supabase:
supabase migration up
```

### 3. Install Authenticator App

Download one of these on your phone:

- **Google Authenticator** (iOS/Android) - Recommended for testing
- **Authy** (iOS/Android/Desktop)
- **Microsoft Authenticator** (iOS/Android)

### 4. Start Development Server

```bash
npm run dev
```

## Testing Checklist

### ✅ Test 1: New User Enrollment (Required 2FA)

**Scenario:** User is required to set up 2FA on first login

**Steps:**

1. Create a new user account via signup
2. Log in with email/password
3. Verify redirect to `/setup-2fa` page
4. Scan QR code with authenticator app
5. Enter 6-digit code from app
6. Verify code is accepted
7. View and download backup codes
8. Complete setup
9. Verify redirect to appropriate dashboard

**Expected Results:**

- ✓ QR code displays correctly
- ✓ Manual entry code shown as alternative
- ✓ Valid code accepted on first try
- ✓ 8 backup codes generated
- ✓ Setup marked complete in database
- ✓ User redirected to dashboard

**Database Verification:**

```sql
SELECT
  id,
  two_factor_enabled,
  two_factor_verified,
  require_2fa_setup
FROM profiles
WHERE email = 'test-user@example.com';

-- Should show: true, true, false
```

---

### ✅ Test 2: Login with 2FA

**Scenario:** Existing user with 2FA enabled logs in

**Steps:**

1. Log out if logged in
2. Go to `/login`
3. Enter email/password
4. Verify 2FA verification screen appears
5. Open authenticator app
6. Enter current 6-digit code
7. Click "Verify"
8. Verify successful login to dashboard

**Expected Results:**

- ✓ Password authentication succeeds
- ✓ 2FA verification screen shown
- ✓ Valid TOTP code grants access
- ✓ User redirected to dashboard
- ✓ Session maintained

**Edge Cases to Test:**

- Invalid code shows error
- Expired code (wait 30+ seconds) rejected
- Code already used rejected (try same code twice)

---

### ✅ Test 3: Backup Code Usage

**Scenario:** User lost authenticator, uses backup code

**Steps:**

1. Log out
2. Go to `/login`
3. Enter email/password
4. Click "Use backup code instead"
5. Enter one of the backup codes from setup
6. Verify login successful
7. Try using same backup code again
8. Verify code is rejected (single-use)

**Expected Results:**

- ✓ Backup code input accepts alphanumeric
- ✓ Valid backup code grants access
- ✓ Warning shown about regenerating codes
- ✓ Same code cannot be reused
- ✓ Used code removed from database

**Database Verification:**

```sql
SELECT backup_codes FROM two_factor_auth WHERE user_id = 'user-id';
-- Should have 7 codes remaining (8 - 1 used)
```

---

### ✅ Test 4: Account Lockout

**Scenario:** Multiple failed login attempts trigger lockout

**Steps:**

1. Log out
2. Go to `/login`
3. Enter email/password
4. Enter invalid 2FA code
5. Repeat 5 times
6. Verify account locked message
7. Try valid code - should still be locked
8. Wait 15 minutes (or modify database)
9. Try again with valid code
10. Verify access granted

**Expected Results:**

- ✓ Each failed attempt logged
- ✓ After 5 failures, account locked
- ✓ Lockout message displayed
- ✓ Valid codes rejected during lockout
- ✓ Access restored after lockout period
- ✓ Failed attempts counter reset

**Database Verification:**

```sql
SELECT
  failed_attempts,
  locked_until
FROM two_factor_auth
WHERE user_id = 'user-id';

-- After 5 failures: failed_attempts = 5, locked_until = timestamp
-- After successful login: failed_attempts = 0, locked_until = null
```

---

### ✅ Test 5: Settings - View Status

**Scenario:** User views 2FA status in settings

**Steps:**

1. Log in as user with 2FA enabled
2. Navigate to Settings
3. Click Security/Privacy tab
4. View 2FA status section

**Expected Results:**

- ✓ Status shows "Enabled and active"
- ✓ Green indicator shown
- ✓ "Disable 2FA" button visible
- ✓ Backup codes section visible
- ✓ Audit log section visible

---

### ✅ Test 6: Regenerate Backup Codes

**Scenario:** User regenerates backup codes

**Steps:**

1. In Settings → Security/Privacy
2. Find "Backup Recovery Codes" section
3. Enter current 6-digit code
4. Click "Regenerate"
5. Verify new codes displayed
6. Download codes
7. Mark checkbox confirming saved
8. Click "Done"
9. Try using old backup code at login
10. Verify old code rejected
11. Try using new backup code
12. Verify new code works

**Expected Results:**

- ✓ Valid TOTP code required to regenerate
- ✓ 8 new codes generated
- ✓ Old codes invalidated immediately
- ✓ New codes work at login
- ✓ Download button creates text file
- ✓ Regeneration logged in audit trail

---

### ✅ Test 7: Disable 2FA

**Scenario:** User disables 2FA

**Steps:**

1. In Settings → Security/Privacy
2. Click "Disable 2FA" button
3. Modal appears
4. Enter current 6-digit code
5. Click "Disable 2FA"
6. Verify success message
7. Log out
8. Log in again
9. Verify no 2FA prompt

**Expected Results:**

- ✓ Confirmation modal shown
- ✓ Valid code required to disable
- ✓ TOTP secret deleted from database
- ✓ Status updated to disabled
- ✓ Audit log entry created
- ✓ Login no longer requires 2FA

**Database Verification:**

```sql
SELECT
  two_factor_enabled,
  two_factor_verified
FROM profiles
WHERE id = 'user-id';
-- Should show: false, false

SELECT * FROM two_factor_auth WHERE user_id = 'user-id';
-- Should return no rows
```

---

### ✅ Test 8: Audit Logs

**Scenario:** View 2FA security activity

**Steps:**

1. In Settings → Security/Privacy
2. Click "View Activity Log"
3. Review recent activities
4. Verify timestamps are correct
5. Verify success/failed states shown
6. Check that different actions are logged:
   - enabled
   - verified
   - login_verified
   - login_failed
   - backup_code_used
   - backup_codes_regenerated
   - disabled

**Expected Results:**

- ✓ All actions logged correctly
- ✓ Timestamps are accurate
- ✓ Success/failure indicated
- ✓ Most recent shown first
- ✓ Readable action names

---

### ✅ Test 9: Multi-Role Testing

**Scenario:** Verify 2FA works for all user roles

**For Each Role (Admin, Tutor, Student, Parent):**

1. Create account with that role
2. Complete 2FA enrollment
3. Log in with 2FA
4. Navigate to Settings
5. Verify 2FA management available
6. Test all 2FA functions

**Expected Results:**

- ✓ Admin - Settings → Security tab
- ✓ Tutor - Settings → Privacy tab
- ✓ Student - Settings → Privacy tab (with other privacy settings)
- ✓ Parent - Settings → Privacy tab
- ✓ All functions work identically
- ✓ UI renders correctly for all roles

---

### ✅ Test 10: Time Drift Tolerance

**Scenario:** Verify codes work with clock differences

**Steps:**

1. Log in requiring 2FA
2. Note current code on authenticator
3. Wait until code changes (30 seconds)
4. Try entering the OLD code
5. Verify it still works (90-second window)
6. Wait another 30 seconds
7. Try entering code from 2 periods ago
8. Verify it's rejected

**Expected Results:**

- ✓ Codes from current period work
- ✓ Codes from ±1 period work (90-second window)
- ✓ Codes from ±2+ periods rejected
- ✓ Prevents replay attacks

---

## Negative Testing

### Invalid Inputs

**Test each:**

- ✓ Enter letters in TOTP field (should only accept numbers)
- ✓ Enter < 6 digits (button disabled)
- ✓ Enter > 6 digits (truncated)
- ✓ Empty submission (prevented)
- ✓ SQL injection attempts (sanitized)
- ✓ XSS attempts in codes (sanitized)

### Edge Cases

**Test each:**

- ✓ Network interruption during enrollment
- ✓ Multiple browser tabs (session consistency)
- ✓ Mobile vs desktop
- ✓ Different browsers
- ✓ Page refresh during verification
- ✓ Back button during setup
- ✓ Logout during 2FA verification

---

## Performance Testing

### Load Testing

**Test:**

- ✓ 10 concurrent enrollments
- ✓ 50 concurrent login verifications
- ✓ Database query performance with 1000+ users

### Response Times

**Expected:**

- ✓ QR code generation < 500ms
- ✓ TOTP verification < 100ms
- ✓ Backup code verification < 100ms
- ✓ Settings page load < 1s

---

## Security Testing

### Encryption Verification

```javascript
// Check encrypted data in database
SELECT totp_secret FROM two_factor_auth LIMIT 1;
// Should be encrypted string, NOT readable base32
```

### Hash Verification

```javascript
// Check hashed backup codes
SELECT backup_codes FROM two_factor_auth LIMIT 1;
// Should be array of hashes, NOT plain codes
```

### Session Security

**Verify:**

- ✓ Session expires appropriately
- ✓ Cannot bypass 2FA by manipulating session
- ✓ Cannot reuse verification tokens
- ✓ Logout clears all session data

---

## Browser Compatibility

**Test in:**

- ✓ Chrome (latest)
- ✓ Firefox (latest)
- ✓ Safari (latest)
- ✓ Edge (latest)
- ✓ Mobile Safari (iOS)
- ✓ Mobile Chrome (Android)

---

## Accessibility Testing

**Verify:**

- ✓ Screen reader support
- ✓ Keyboard navigation
- ✓ Color contrast for status indicators
- ✓ Focus indicators visible
- ✓ Error messages announced
- ✓ ARIA labels present

---

## Known Issues / Limitations

Document any issues found:

- [ ] Issue: **\_**
- [ ] Steps to reproduce: **\_**
- [ ] Expected vs Actual: **\_**
- [ ] Severity: **\_**

---

## Sign-Off

After completing all tests:

**Tester:** ********\_\_\_********  
**Date:** ********\_\_\_********  
**Version:** ********\_\_\_********  
**Pass/Fail:** ********\_\_\_********

**Notes:**

---

---

---

---

## Quick Test Commands

```bash
# Start dev server
npm run dev

# Check database
supabase db dump

# View logs
supabase logs

# Reset test user 2FA
# (Replace 'user-id' with actual ID)
psql $DATABASE_URL -c "UPDATE profiles SET two_factor_enabled = false, two_factor_verified = false WHERE id = 'user-id';"
psql $DATABASE_URL -c "DELETE FROM two_factor_auth WHERE user_id = 'user-id';"
```

---

## Success Criteria

2FA implementation is complete when:

- ✅ All 10 main tests pass
- ✅ All negative tests pass
- ✅ All 4 roles tested
- ✅ Security verification passed
- ✅ No critical bugs found
- ✅ Documentation complete
- ✅ Ready for pilot launch (Nov 7, 2025)
