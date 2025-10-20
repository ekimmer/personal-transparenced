# Supabase Setup Guide

This guide will help you configure your Supabase instance for the Tutor Insight Engine.

## 🚀 Quick Start (Cloud Supabase)

### Step 1: Get Your Supabase Credentials

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click on **Settings** (gear icon in sidebar)
4. Click on **API**
5. Copy the following:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)

### Step 2: Create Your .env File

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Open `.env` and fill in your credentials:

   ```env
   VITE_PROD_SUPABASE_URL=https://your-project.supabase.co
   VITE_PROD_SUPABASE_ANON_KEY=eyJhbGc...your-actual-key
   ```

3. **Important**: Never commit `.env` to git (already in .gitignore)

### Step 3: Apply Database Schema

You have two options to set up your database schema:

#### Option A: SQL Editor (Recommended for Quick Setup)

1. Go to your Supabase Dashboard
2. Click **SQL Editor** in the sidebar
3. Click **New Query**
4. Copy the contents of `src/database/schema.sql`
5. Paste into the SQL Editor
6. Click **Run** (or press Cmd/Ctrl + Enter)

#### Option B: Migration Files (Better for Version Control)

1. Install Supabase CLI if you haven't:

   ```bash
   npm install -g supabase
   ```

2. Link your local project to Supabase:

   ```bash
   supabase link --project-ref your-project-ref
   ```

   Find your project ref in: Dashboard → Settings → General → Reference ID

3. Push existing migrations:

   ```bash
   supabase db push
   ```

4. For future schema changes, create migrations:
   ```bash
   supabase migration new your_migration_name
   ```

### Step 4: Verify Setup

1. Start your dev server:

   ```bash
   npm run dev
   ```

2. Check browser console for:

   - `🚀 Using PRODUCTION Supabase configuration` (or LOCAL if on localhost)
   - No connection errors

3. Try logging in with a test account or creating one

---

## 🐳 Advanced: Local Development with Docker (Optional)

Only set this up if you need offline development or want to test migrations safely.

### Prerequisites

- Docker Desktop installed and running
- Supabase CLI installed: `npm install -g supabase`

### Steps

1. Initialize Supabase locally:

   ```bash
   supabase init
   ```

2. Start local Supabase:

   ```bash
   supabase start
   ```

   This will output your local credentials. Add them to `.env`:

   ```env
   VITE_SUPABASE_URL=http://localhost:54321
   VITE_SUPABASE_ANON_KEY=eyJhb...local-key
   ```

3. Apply migrations:

   ```bash
   supabase db reset
   ```

4. When you make schema changes:
   ```bash
   supabase db diff -f your_migration_name
   supabase db push
   ```

### Local vs Cloud Switching

The app automatically detects:

- **localhost** → uses `VITE_SUPABASE_URL` (local)
- **transparenced.com** → uses `VITE_PROD_SUPABASE_URL` (cloud)
- **Any other domain** → uses production

See `src/supabase/client.js` for the logic.

---

## 📊 Database Schema Sync Strategy

### For Now (Pre-Pilot)

1. ✅ Use cloud Supabase dashboard SQL Editor
2. ✅ Apply schema from `src/database/schema.sql`
3. ✅ Make changes directly in dashboard
4. ✅ Update `schema.sql` file to match

### After Pilot (Production-Ready)

1. Use migrations for all schema changes
2. Test locally with Docker first
3. Push to staging → test → push to production
4. Never edit production database directly

---

## 🔐 Security Checklist

- [ ] `.env` is in `.gitignore` ✅ (already done)
- [ ] Never commit API keys to git
- [ ] Use Row Level Security (RLS) policies (already in schema.sql)
- [ ] Keep `anon` key public-facing only
- [ ] Never expose `service_role` key in frontend

---

## 🔄 Keeping Code & Supabase Synced

### What's in Version Control (Git)

- ✅ Migration files (`supabase/migrations/`)
- ✅ Schema definitions (`src/database/schema.sql`)
- ✅ Environment template (`.env.example`)

### What's NOT in Version Control

- ❌ `.env` file (contains secrets)
- ❌ Database data
- ❌ Supabase local files (if using Docker)

### Sync Workflow

1. Make schema changes in Supabase dashboard
2. Export changes: `supabase db diff > schema_update.sql`
3. Review and create migration: `supabase migration new update_name`
4. Commit migration file to git
5. Team members run: `supabase db push`

---

## 🆘 Troubleshooting

### "Connection refused" error

- Check: Is your `.env` file created with correct values?
- Check: Did you copy from `.env.example`?
- Check: Are you using the right Supabase URL (no trailing slash)?

### "Failed to fetch" error

- Check: Internet connection
- Check: Supabase project is running (not paused)
- Check: CORS is enabled in Supabase (should be by default)

### Authentication not working

- Check: Email confirmation is disabled in Supabase settings (for dev)
  - Dashboard → Authentication → Settings → Enable email confirmations (toggle off for dev)
- Check: Profile creation trigger exists (see `supabase/migrations/`)

### Schema not applying

- Check: You're connected to the right project
- Check: SQL syntax in schema file
- Check: Run each section separately if errors occur

---

## 📝 Quick Reference

### Supabase Dashboard Sections You'll Use Often

- **Table Editor**: View/edit data manually
- **SQL Editor**: Run queries and apply schema
- **Authentication**: Manage users, see signups
- **Database**: See migrations, relationships
- **Storage**: For file uploads (future: session recordings)

### Environment Files

- `.env.example` - Template (committed to git)
- `.env` - Your actual config (never committed)
- `supabase/config.toml` - Local Supabase config (if using Docker)

### Key Files

- `src/supabase/client.js` - Supabase connection logic
- `src/database/schema.sql` - Current database schema
- `supabase/migrations/` - Version-controlled schema changes
