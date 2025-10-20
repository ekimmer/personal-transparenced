# 🚀 Quick Setup Instructions

## Step 1: Install Dependencies

```bash
npm install
```

This will install `dotenv` and other dependencies.

## Step 2: Create Your .env File

Create a file named `.env` in the root directory with:

```env
# Production Supabase (get from https://supabase.com/dashboard)
VITE_PROD_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_PROD_SUPABASE_ANON_KEY=eyJhbGciOiJIUz...your-long-anon-key

# App Configuration
VITE_APP_URL=http://localhost:5173
```

**Where to find your Supabase credentials:**

1. Go to https://supabase.com/dashboard
2. Select your project
3. Click **Settings** (gear icon)
4. Click **API**
5. Copy:
   - **Project URL** → paste as `VITE_PROD_SUPABASE_URL`
   - **anon public** key → paste as `VITE_PROD_SUPABASE_ANON_KEY`

## Step 3: Apply Database Schema

1. Go to your Supabase Dashboard
2. Click **SQL Editor** in sidebar
3. Click **New Query**
4. Open `src/database/schema.sql` in your code editor
5. Copy ALL the SQL
6. Paste into Supabase SQL Editor
7. Click **Run** (or Cmd/Ctrl + Enter)

You should see "Success. No rows returned" - this is correct!

## Step 4: Validate Setup

Run the validation script:

```bash
npm run validate-supabase
```

This will check:

- ✅ Environment variables are set
- ✅ Connection to Supabase works
- ✅ All required tables exist
- ✅ Basic queries work

## Step 5: Start Development

```bash
npm run dev
```

Open browser to http://localhost:5173

Check the browser console for:

- Should see: `🚀 Using PRODUCTION Supabase configuration`
- Should NOT see any connection errors

## Troubleshooting

### "Environment variable missing" error

- Make sure `.env` file exists in project root
- Check that variable names match exactly (including `VITE_` prefix)
- Restart dev server after creating `.env`

### "Failed to connect" error

- Verify Supabase project is not paused (check dashboard)
- Check URL doesn't have trailing slash
- Make sure you copied the full anon key

### "Table does not exist" error

- Schema wasn't applied. Go back to Step 3
- If schema fails, run it section by section to find errors

## Next Steps

Once validation passes, you're ready to code! We'll start with:

1. Settings pages database integration
2. Profile updates
3. Password changes
4. Notification preferences

See `SUPABASE_SETUP.md` for detailed documentation.

