# Two-Factor Authentication (2FA) Implementation Guide

## Overview

This document describes the Two-Factor Authentication (2FA) system implemented for the Tutor Insight Engine platform. The implementation uses Time-based One-Time Password (TOTP) authentication, compatible with popular authenticator apps like Google Authenticator, Authy, and Microsoft Authenticator.

## Features

✅ **TOTP-based 2FA** - Industry-standard time-based one-time passwords  
✅ **QR Code Enrollment** - Easy setup with any authenticator app  
✅ **Backup Recovery Codes** - 8 single-use codes for emergency access  
✅ **Account Lockout Protection** - Temporary lock after 5 failed attempts  
✅ **Audit Logging** - Complete security activity tracking  
✅ **Encrypted Storage** - TOTP secrets encrypted at rest  
✅ **All Roles Supported** - Works for admins, tutors, students, and parents  
✅ **Optional or Required** - Can be enforced for specific users

## Architecture

### Database Schema

Three main tables handle 2FA functionality:

1. **`profiles` table additions:**

   - `two_factor_enabled` - Boolean flag for 2FA status
   - `two_factor_verified` - Whether 2FA setup is complete
   - `require_2fa_setup` - Force 2FA setup on next login

2. **`two_factor_auth` table:**

   - `totp_secret` - Encrypted TOTP secret key
   - `backup_codes` - Array of hashed backup codes
   - `failed_attempts` - Failed verification counter
   - `locked_until` - Temporary lockout timestamp

3. **`two_factor_logs` table:**
   - Audit trail of all 2FA activities
   - Tracks actions, success/failure, timestamps

### Security Features

- **Encryption:** TOTP secrets encrypted with AES before storage
- **Hashing:** Backup codes stored as SHA-256 hashes
- **Rate Limiting:** Account locked for 15 minutes after 5 failed attempts
- **Time Window:** 90-second validation window (±1 period) for clock drift
- **Single-Use Codes:** Each backup code can only be used once

## Setup Instructions

### 1. Run Database Migration

```bash
# Apply the 2FA migration to your Supabase database
supabase db push
```

Or manually run: `supabase/migrations/20251020000000_add_two_factor_auth.sql`

### 2. Set Environment Variables

Add to your `.env` file:

```env
# 2FA Encryption Key - CHANGE THIS IN PRODUCTION!
# Generate a strong random key: openssl rand -base64 32
VITE_2FA_ENCRYPTION_KEY=your-strong-random-encryption-key-here
```

**⚠️ CRITICAL:** Use a strong, unique encryption key in production. Never commit this to version control.

### 3. Install Dependencies

Dependencies are already installed if you've run `npm install`:

- `otpauth` - TOTP generation and verification
- `qrcode` - QR code generation
- `crypto-js` - Encryption and hashing

## User Flows

### First-Time Setup (Required 2FA)

1. User logs in with email/password
2. System detects `require_2fa_setup = true`
3. User redirected to `/setup-2fa`
4. User scans QR code with authenticator app
5. User enters 6-digit code to verify
6. User saves 8 backup codes
7. User redirected to dashboard

### Login with 2FA

1. User enters email/password
2. Password validated successfully
3. System checks if 2FA enabled
4. 2FA verification screen shown
5. User enters 6-digit code from authenticator app
6. Code verified, user logged in

### Disabling 2FA

1. User navigates to Settings → Security/Privacy tab
2. Clicks "Disable 2FA"
3. Enters current 6-digit code to confirm
4. 2FA disabled, TOTP secret deleted

### Regenerating Backup Codes

1. User navigates to Settings → Security/Privacy tab
2. Enters 6-digit verification code
3. Clicks "Regenerate Backup Codes"
4. New codes generated (old codes invalidated)
5. User downloads/copies new codes

## API Reference

### Core Functions

Located in `src/services/twoFactorService.js`:

#### `enroll2FA(userId, userEmail)`

Generates TOTP secret, QR code, and backup codes for enrollment.

**Returns:**

```javascript
{
  secret: "BASE32ENCODEDSECRET",
  qrCode: "data:image/png;base64,...",
  backupCodes: ["ABC12345", "DEF67890", ...]
}
```

#### `verify2FASetup(userId, userEmail, token)`

Verifies initial setup by checking a TOTP token.

**Returns:** `boolean` - true if valid

#### `verify2FALogin(userId, userEmail, token)`

Verifies TOTP token or backup code during login.

**Returns:**

```javascript
{
  success: boolean,
  isBackupCode: boolean
}
```

#### `check2FAStatus(userId)`

Checks user's 2FA enrollment status.

**Returns:**

```javascript
{
  enabled: boolean,
  verified: boolean,
  requireSetup: boolean
}
```

#### `disable2FA(userId, userEmail, token)`

Disables 2FA after verifying current token.

**Returns:** `boolean` - true if disabled successfully

#### `regenerateBackupCodes(userId, userEmail, token)`

Generates new backup codes after verifying current token.

**Returns:** `string[]` - array of new backup codes

#### `get2FALogs(userId, limit)`

Retrieves audit logs for a user.

**Returns:** `array` - audit log entries

## UI Components

### `<TwoFactorEnrollment />`

Complete enrollment flow with QR code display and backup code saving.

**Props:**

- `onComplete`: Callback when enrollment succeeds
- `onCancel`: Callback when user cancels
- `isRequired`: Whether 2FA is mandatory

### `<TwoFactorVerification />`

Login verification screen for entering 6-digit codes.

**Props:**

- `userId`: User's ID
- `userEmail`: User's email
- `onVerified`: Callback when verification succeeds
- `onCancel`: Callback to return to login

### `<TwoFactorSettings />`

Complete settings management UI for enabling/disabling 2FA, viewing logs, regenerating codes.

No props required - automatically uses current authenticated user.

## Integration Points

### Login Flow (`src/pages/public/utility/Login.jsx`)

After password authentication:

```javascript
const twoFactorStatus = await check2FAStatus(loginData.user.id);

if (twoFactorStatus.enabled && twoFactorStatus.verified) {
  // Show 2FA verification
  setShow2FA(true);
} else if (twoFactorStatus.requireSetup) {
  // Force 2FA setup
  navigate("/setup-2fa");
} else {
  // Normal login
  navigate(`/${role}/dashboard`);
}
```

### Settings Pages

All role-specific settings pages now include the `<TwoFactorSettings />` component in their Security/Privacy tab:

- `/admin/settings` → Security tab
- `/tutor/settings` → Privacy tab
- `/student/settings` → Privacy tab (with other privacy options)
- `/parent/settings` → Privacy tab

## Testing Guide

### Manual Testing Checklist

- [ ] **Enrollment Flow**

  - [ ] Generate QR code successfully
  - [ ] Scan with Google Authenticator
  - [ ] Verify code works
  - [ ] Save backup codes
  - [ ] Complete enrollment

- [ ] **Login Flow**

  - [ ] Login requires 2FA code after password
  - [ ] Valid TOTP code grants access
  - [ ] Invalid code shows error
  - [ ] Backup code works
  - [ ] Backup code becomes invalid after use

- [ ] **Account Security**

  - [ ] 5 failed attempts locks account
  - [ ] Account unlocks after 15 minutes
  - [ ] Lockout message displayed

- [ ] **Settings Management**

  - [ ] Can view 2FA status
  - [ ] Can disable 2FA with verification
  - [ ] Can regenerate backup codes
  - [ ] Can view audit logs

- [ ] **Multi-Role Testing**
  - [ ] Test as Admin
  - [ ] Test as Tutor
  - [ ] Test as Student
  - [ ] Test as Parent

### Using a Test Authenticator

For testing, use any of these apps:

- Google Authenticator (iOS/Android)
- Authy (iOS/Android/Desktop)
- Microsoft Authenticator (iOS/Android)
- 1Password (has TOTP support)

Or use an online TOTP generator for testing (NOT for production):

- https://totp.danhersam.com/

## Security Best Practices

### Production Deployment

1. **Generate Strong Encryption Key:**

   ```bash
   openssl rand -base64 32
   ```

   Store in environment variable, never in code.

2. **Use HTTPS Only:**
   Ensure all 2FA pages served over HTTPS.

3. **Monitor Audit Logs:**
   Regularly review `two_factor_logs` table for suspicious activity.

4. **Rate Limiting:**
   Consider adding API rate limiting for enrollment/verification endpoints.

5. **Backup Key Rotation:**
   Periodically remind users to regenerate backup codes.

6. **Session Management:**
   Ensure session tokens expire appropriately after 2FA verification.

### User Education

Provide users with:

- Instructions on choosing authenticator apps
- Importance of saving backup codes
- What to do if they lose their device
- Contact information for 2FA recovery (support team)

## Compliance Notes

### FERPA Compliance

2FA helps meet FERPA requirements by:

- Adding authentication factor beyond passwords
- Logging all authentication attempts
- Protecting access to student records

### SOC 2 / Security Audits

Implementation includes:

- Encrypted storage of secrets
- Comprehensive audit trails
- Account lockout mechanisms
- Single-use backup codes

## Troubleshooting

### "Invalid verification code" - but code is correct

**Cause:** Clock drift between server and device

**Solution:**

- Ensure server time is synchronized (NTP)
- Authenticator apps should sync time
- Current implementation has 90-second window (should handle most drift)

### User lost access to authenticator app

**Options:**

1. User can use backup codes
2. If backup codes lost, admin must manually:
   ```sql
   -- Disable 2FA for user
   UPDATE profiles SET two_factor_enabled = false WHERE id = 'user-id';
   DELETE FROM two_factor_auth WHERE user_id = 'user-id';
   ```

### QR code not scanning

**Solutions:**

- Increase QR code size (adjust width in generateQRCode)
- Provide manual entry code
- Check error correction level

## Future Enhancements

Possible improvements:

- [ ] SMS fallback option (note: less secure than TOTP)
- [ ] WebAuthn/FIDO2 support (hardware keys)
- [ ] Admin dashboard for 2FA statistics
- [ ] Bulk 2FA enforcement for roles
- [ ] Grace period for 2FA enforcement
- [ ] Remember device for 30 days option
- [ ] Email notification on 2FA changes

## Support

For questions or issues:

- Review audit logs in database
- Check browser console for client errors
- Verify encryption key is set correctly
- Ensure database migration ran successfully

## Conclusion

This implementation provides enterprise-grade 2FA security for your tutoring platform, protecting sensitive student information while maintaining a smooth user experience. The system is production-ready and follows industry best practices for TOTP authentication.
