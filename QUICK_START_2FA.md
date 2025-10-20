# Two-Factor Authentication - Quick Start Guide

## ✅ Implementation Status: COMPLETE

All 2FA components have been successfully implemented and are ready for testing!

---

## 🚀 Get Started in 3 Steps

### Step 1: Add Environment Variable (1 minute)

Create or update your `.env` file in the project root:

```bash
# For development/testing
VITE_2FA_ENCRYPTION_KEY=dev-test-key-12345

# For production - generate with: openssl rand -base64 32
VITE_2FA_ENCRYPTION_KEY=<your-strong-random-key>
```

### Step 2: Run Database Migration (1 minute)

```bash
# Navigate to your project directory
cd C:\Users\willp\Desktop\tutor-insight-engine

# Apply the migration
supabase db push
```

**Alternative:** Manually run the SQL file in Supabase dashboard:

- Upload `supabase/migrations/20251020000000_add_two_factor_auth_fixed.sql`

**Note:** This migration works with your existing schema and uses `user_preferences` table.

### Step 3: Test It! (5 minutes)

```bash
# Start your development server
npm run dev
```

Then:

1. Open http://localhost:5173
2. Create a new test account or use existing
3. Log in - you'll be prompted to set up 2FA
4. Use Google Authenticator (or any TOTP app) to scan QR code
5. Enter the 6-digit code
6. Save your backup codes
7. Done! Try logging out and in again

---

## 📱 Get an Authenticator App

Download one of these (all free):

**Mobile:**

- **Google Authenticator** (iOS/Android) ⭐ Recommended
- **Microsoft Authenticator** (iOS/Android)
- **Authy** (iOS/Android)

**Desktop:**

- **Authy** (Windows/Mac/Linux)
- **1Password** (Premium feature)

---

## 🎯 What You Can Do Now

### As a User:

- ✅ Enable 2FA in Settings → Security/Privacy
- ✅ Scan QR code with authenticator app
- ✅ Get 8 backup codes for emergencies
- ✅ Log in with 6-digit codes
- ✅ Use backup codes if you lose your phone
- ✅ Regenerate backup codes anytime
- ✅ Disable 2FA if needed
- ✅ View security activity logs

### As an Admin:

- ✅ Require 2FA for specific users/roles
- ✅ View audit logs in database
- ✅ Reset 2FA for users who lose access
- ✅ Monitor security events

---

## 📍 Where to Find 2FA Features

### Login Flow

- `/login` - Enter password, then 2FA code
- `/setup-2fa` - First-time 2FA setup (auto-redirect)

### Settings Pages

- **Admin:** Settings → Security tab
- **Tutor:** Settings → Privacy tab
- **Student:** Settings → Privacy tab
- **Parent:** Settings → Privacy tab

---

## 🧪 Quick Test Scenarios

### Test 1: Basic Setup (2 min)

```
1. Create account → Log in
2. Scan QR code with phone
3. Enter code → Success!
```

### Test 2: Login with 2FA (30 sec)

```
1. Log out
2. Log in with password
3. Enter 6-digit code from app
4. Access granted!
```

### Test 3: Backup Code (1 min)

```
1. Log out
2. Log in with password
3. Click "Use backup code"
4. Enter one of your 8 codes
5. Access granted!
```

---

## 🔒 Security Features Included

✅ **Encrypted Secrets** - TOTP keys encrypted with AES  
✅ **Hashed Backup Codes** - Stored as SHA-256 hashes  
✅ **Account Lockout** - 15 min lock after 5 failures  
✅ **Audit Logging** - All actions logged  
✅ **Time Tolerance** - 90-second window for clock drift  
✅ **Single-Use Codes** - Backup codes work once

---

## 🛠️ Troubleshooting

### "Invalid code" but I know it's right

- Check your phone's time is synchronized
- Try the next code (they change every 30 seconds)
- Use a backup code instead

### QR code won't scan

- Zoom in on the screen
- Try the manual entry code shown below QR
- Ensure good lighting for camera

### Forgot to save backup codes

- Go to Settings → Security/Privacy
- Enter current 6-digit code
- Click "Regenerate Backup Codes"
- Save the new ones!

### Lost phone AND backup codes

- Contact admin for account recovery
- Admin can reset 2FA in database

---

## 📚 Full Documentation

For detailed information, see:

- `2FA_IMPLEMENTATION_SUMMARY.md` - Overview and deployment
- `2FA_IMPLEMENTATION.md` - Technical deep dive
- `2FA_TESTING_GUIDE.md` - Complete testing checklist

---

## ✨ You're All Set!

The 2FA system is ready to use. Start testing and deploy with confidence!

**Next:** Test the flows, then enable for your pilot program users before Nov 7, 2025 launch. 🚀
