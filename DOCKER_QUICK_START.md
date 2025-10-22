# Docker Quick Start Checklist

Follow these steps in order to get local Supabase running:

## ☐ Step 1: Start Docker Desktop

- Open Docker Desktop app
- Wait for it to fully start (whale icon stops animating)

## ☐ Step 2: Start Local Supabase

```bash
npx supabase start
```

Expected output:

```
Started supabase local development setup.

         API URL: http://localhost:54321
          DB URL: postgresql://postgres:postgres@localhost:54322/postgres
      Studio URL: http://localhost:54323
    Inbucket URL: http://localhost:54324
        anon key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## ☐ Step 3: Create .env File

Create `.env` in project root with:

```env
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
VITE_2FA_ENCRYPTION_KEY=local-dev-key-for-testing
VITE_APP_URL=http://localhost:5173

# Keep production keys for deployment
VITE_PROD_SUPABASE_URL=https://jvlifssqiuezbqcwdmxf.supabase.co
VITE_PROD_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2bGlmc3NxaXVlemJxY3dkbXhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MjA5MDAsImV4cCI6MjA2NzQ5NjkwMH0.WanzW_hlLxBFElN4yLerBWUp96UQrDiIiNNmGZRXlTM
```

## ☐ Step 4: Reset Database (Run Migrations)

```bash
npx supabase db reset
```

This applies all your migrations from `supabase/migrations/`.

## ☐ Step 5: Start Your App

```bash
npm run dev
```

## ☐ Step 6: Verify Connection

Open http://localhost:5173 and check console:

- Should see: `🔧 Local development mode`
- Should see: `🐳 Using local Docker Supabase`
- Should see: `✅ Supabase connected`

## ☐ Step 7: Test Features

1. **Sign Up** - Create a test account
2. **Login** - Log in with test account
3. **2FA Enrollment** - Should load without hanging
4. **Settings** - All tabs should work
5. **Logout** - Should redirect quickly

---

## Troubleshooting

**"Cannot connect to Docker daemon"**
→ Start Docker Desktop first

**"Port already in use"**

```bash
npx supabase stop
npx supabase start
```

**App still uses production**
→ Check `.env` has `VITE_SUPABASE_URL=http://localhost:54321`
→ Restart dev server: `npm run dev`

**Migrations fail**

```bash
npx supabase db reset --debug
```

**Still hanging?**
→ Open browser console (F12) and share the error messages

---

## What Got Cleaned Up

✅ Removed all direct fetch workarounds  
✅ Restored proper Supabase client usage  
✅ Fixed 2FA schema issues  
✅ Cleaned up AuthContext  
✅ Simplified client configuration  
✅ Added Docker environment detection

---

## To Switch Back to Production

1. Remove `VITE_SUPABASE_URL` from `.env`
2. Restart dev server
3. App will use `VITE_PROD_SUPABASE_URL`

