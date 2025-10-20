# 🎯 Step-by-Step Setup Checklist

Follow these steps **in order**. Check off each one as you complete it.

---

## ✅ Step 1: Install Dependencies

```bash
npm install
```

**Expected:** Installation completes successfully with `dotenv` package added.

---

## ✅ Step 2: Create .env File

Create a file named `.env` in your project root directory with:

```env
VITE_PROD_SUPABASE_URL=https://your-project.supabase.co
VITE_PROD_SUPABASE_ANON_KEY=your-anon-key-here
VITE_APP_URL=http://localhost:5173
```

### How to Get Your Credentials:

1. Go to https://supabase.com/dashboard
2. Select your project (or create one if you haven't)
3. Click **Settings** (gear icon in left sidebar)
4. Click **API**
5. Copy **Project URL** → paste as `VITE_PROD_SUPABASE_URL`
6. Copy **anon public** key → paste as `VITE_PROD_SUPABASE_ANON_KEY`

**⚠️ Important:**

- Don't add quotes around the values
- Make sure there's no trailing slash on the URL
- The anon key is the LONG one (starts with `eyJ...`)

---

## ✅ Step 3: Apply Database Schema

### Option A: SQL Editor (Recommended)

1. **Open Supabase Dashboard** → Your Project
2. Click **SQL Editor** in left sidebar
3. Click **+ New Query** button
4. **Open `src/database/schema.sql`** in your code editor
5. **Copy ALL the SQL** (Ctrl/Cmd + A, then Ctrl/Cmd + C)
6. **Paste into Supabase SQL Editor**
7. Click **Run** (or press Ctrl/Cmd + Enter)

**Expected Result:**

- "Success. No rows returned" message
- No error messages

### If You Get Errors:

**Error: "relation already exists"**

- Tables already exist from previous setup
- Safe to ignore OR drop tables first (dev only):
  ```sql
  DROP TABLE IF EXISTS user_preferences CASCADE;
  -- then run the CREATE TABLE statements
  ```

**Other errors:**

- Run the SQL in sections (one table at a time)
- Check you copied the entire file
- Make sure you're in the right project

---

## ✅ Step 4: Validate Setup

Run the validation script:

```bash
npm run validate-supabase
```

**Expected Output:**

```
🔍 Validating Supabase Setup...

1️⃣  Checking Environment Variables...
✅ Environment variables found

2️⃣  Testing Supabase Connection...
✅ Successfully connected to Supabase

3️⃣  Checking Database Tables...
✅ Table 'profiles' exists
✅ Table 'user_preferences' exists
✅ Table 'resources' exists
✅ Table 'contracts' exists
✅ Table 'students' exists
✅ Table 'tutors' exists
✅ Table 'jobs' exists
✅ Table 'sessions' exists
✅ Table 'messages' exists
✅ Table 'notes' exists
✅ Table 'audit_logs' exists

4️⃣  Testing Common Operations...
✅ Successfully queried profiles table (X rows)

🎉 Supabase setup is complete and working!
```

### If Validation Fails:

**"Environment variable missing"**

- Check `.env` file exists in root directory
- Check variable names are exactly: `VITE_PROD_SUPABASE_URL` and `VITE_PROD_SUPABASE_ANON_KEY`
- Restart dev server: Stop (Ctrl+C) and run `npm run dev` again

**"Failed to connect"**

- Check Supabase project is not paused (dashboard will show if paused)
- Verify URL is correct (no trailing slash)
- Verify anon key is complete (very long string)

**"Table does not exist"**

- Schema wasn't applied correctly
- Go back to Step 3 and re-apply schema

---

## ✅ Step 5: Verify in Supabase Dashboard

Quick visual check:

1. Go to Supabase Dashboard → **Table Editor**
2. Check left sidebar shows these tables:

   - ✅ profiles
   - ✅ user_preferences ← NEW!
   - ✅ resources
   - ✅ And other tables...

3. Click on **profiles** table

   - Check columns include: `bio`, `school`, `learning_style` ← NEW!

4. Click on **user_preferences** table
   - Should see columns for notification settings ← NEW!

---

## ✅ Step 6: Test Dev Server

```bash
npm run dev
```

Open http://localhost:5174 (or whatever port it shows)

**Check browser console (F12):**

- Should see: `🚀 Using PRODUCTION Supabase configuration`
- Should NOT see any red error messages

**Optional Test:**

- Try logging in with a test account
- OR create a new account to test signup

---

## 🎉 You're Done!

When ALL steps above are complete and validation passes:

### ✅ **Tell me:** "Setup complete, validation passed!"

Then we'll immediately start coding:

1. Create database helper functions
2. Connect Settings pages to Supabase
3. Implement profile updates
4. Add password change functionality
5. Wire up notification preferences

---

## 📋 Quick Troubleshooting Reference

| Problem                | Solution                                                 |
| ---------------------- | -------------------------------------------------------- |
| Can't find .env        | Create it in project root (same level as package.json)   |
| Validation fails       | Check .env has correct values, restart dev server        |
| SQL errors             | Run schema section by section, check for existing tables |
| Connection refused     | Verify Supabase project is active (not paused)           |
| Profile fields missing | Re-run schema, check you copied the updated version      |

---

## 📚 Documentation Reference

- **Quick Start:** This file (STEP_BY_STEP_CHECKLIST.md)
- **Schema Changes:** SCHEMA_CHANGES.md
- **Detailed Setup:** SUPABASE_SETUP.md
- **Setup Instructions:** SETUP_INSTRUCTIONS.md
- **Feature Roadmap:** TODO.md

---

## 🚨 IMPORTANT

Before you tell me setup is complete, make sure:

- [ ] `npm run validate-supabase` shows ALL GREEN ✅
- [ ] Dev server runs without errors
- [ ] Browser console shows Supabase connected
- [ ] You can see the new tables in Supabase dashboard

Then we're ready to code! 🚀

