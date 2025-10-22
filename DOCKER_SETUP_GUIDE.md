# Docker Supabase Setup Guide

This guide will help you set up local Supabase with Docker for development.

## Prerequisites

1. **Docker Desktop** - Download and install from https://www.docker.com/products/docker-desktop
2. **Supabase CLI** - Already in package.json

## Setup Steps

### 1. Start Docker Desktop

Make sure Docker Desktop is running on your machine.

### 2. Initialize Supabase (First Time Only)

```bash
npx supabase init
```

This creates the `supabase/` directory structure (already done in your project).

### 3. Start Local Supabase

```bash
npx supabase start
```

This will:

- Download necessary Docker images
- Start PostgreSQL, PostgREST, GoTrue (auth), and other services
- Display connection details including:
  - API URL: `http://localhost:54321`
  - Anon Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
  - Service role key, Studio URL, etc.

**Important**: Save these values! You'll need them for your .env file.

### 4. Create/Update .env File

Create a `.env` file in your project root:

```env
# Local Docker Supabase (from `npx supabase start` output)
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0

# Keep these for production deployments
VITE_PROD_SUPABASE_URL=https://jvlifssqiuezbqcwdmxf.supabase.co
VITE_PROD_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2bGlmc3NxaXVlemJxY3dkbXhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MjA5MDAsImV4cCI6MjA2NzQ5NjkwMH0.WanzW_hlLxBFElN4yLerBWUp96UQrDiIiNNmGZRXlTM

# 2FA Encryption Key
VITE_2FA_ENCRYPTION_KEY=your-secret-encryption-key-change-this

# App URL
VITE_APP_URL=http://localhost:5173
```

### 5. Run Database Migrations

Your migrations are in `supabase/migrations/`. Apply them to local database:

```bash
npx supabase db reset
```

This will:

- Reset the local database
- Run all migrations in order
- Set up tables, RLS policies, triggers, etc.

### 6. Access Supabase Studio

Open your browser to: **http://localhost:54323**

This is the local Supabase Studio where you can:

- View tables and data
- Run SQL queries
- Test RLS policies
- View logs
- Manage authentication

### 7. Start Your App

```bash
npm run dev
```

Your app will now connect to **local Docker Supabase** instead of production!

## How the Client Works

The `src/supabase/client.js` automatically detects your environment:

**Localhost:**

- Checks for `VITE_SUPABASE_URL` in .env
- If set to `http://localhost:54321`, uses local Docker
- If not set, falls back to production URL

**Production:**

- Uses `VITE_PROD_SUPABASE_URL` from environment

## Useful Commands

```bash
# Start Supabase
npx supabase start

# Stop Supabase
npx supabase stop

# Check status
npx supabase status

# Reset database (rerun migrations)
npx supabase db reset

# View logs
npx supabase logs

# Access database directly
npx supabase db dump

# Generate migration from local changes
npx supabase db diff

# Push local changes to remote
npx supabase db push
```

## Troubleshooting

### Port Already in Use

If port 54321 is taken:

```bash
npx supabase stop
npx supabase start
```

### Docker Not Running

Error: `Cannot connect to Docker daemon`

- Start Docker Desktop and wait for it to fully load

### Migrations Failed

```bash
npx supabase db reset --debug
```

### Can't Connect from App

1. Check `.env` has correct values
2. Verify `npx supabase status` shows all services running
3. Check console logs in browser for connection errors
4. Try accessing http://localhost:54323 to confirm Studio loads

## Benefits of Local Development

✅ **Fast iteration** - No network latency  
✅ **Offline development** - Work without internet  
✅ **Safe testing** - Don't affect production data  
✅ **Easy debugging** - Full access to logs and database  
✅ **Migration testing** - Test schema changes locally first

## Switching Between Local and Production

**For Local Development:**
Set in `.env`:

```env
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_ANON_KEY=<local-key>
```

**For Production Testing:**
Remove or comment out `VITE_SUPABASE_URL` in `.env`:

```env
# VITE_SUPABASE_URL=http://localhost:54321
# VITE_SUPABASE_ANON_KEY=<local-key>
```

The client will automatically use `VITE_PROD_SUPABASE_URL`.

## Next Steps

Once Docker Supabase is running:

1. Create test user accounts
2. Test all authentication flows
3. Test 2FA enrollment and verification
4. Debug any issues with full visibility
5. Push working migrations to production

