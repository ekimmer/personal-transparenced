# Supabase Development & Testing Guide

How to set up and validate Supabase (auth, database, storage, realtime) locally and in staging before production.

---

## 1. Create a Supabase Project

### Option A: Cloud (recommended for dev)

1. Go to [supabase.com](https://supabase.com) → **New Project**
2. Choose organization, name it (e.g. `tutor-insight-dev`)
3. Set a strong database password (save it for `.env`)
4. Pick a region close to you
5. Wait for the project to be created

### Option B: Local with Supabase CLI

For fully offline or reproducible dev:

```bash
npx supabase init
npx supabase start
```

This runs Postgres, Auth, Storage, etc. in Docker. You get local URLs and keys in the CLI output.

---

## 2. Environment Variables

Create `.env.local` in the project root:

```env
# Development (use your Supabase project URL and anon key)
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: separate prod keys if you want to point to a different project
# VITE_PROD_SUPABASE_URL=
# VITE_PROD_SUPABASE_ANON_KEY=

# App
VITE_APP_URL=http://localhost:5173
```

**Where to find values:**
- Supabase Dashboard → **Project Settings** → **API**
- `Project URL` → `VITE_SUPABASE_URL`
- `anon` `public` key → `VITE_SUPABASE_ANON_KEY`

---

## 3. Supabase Client Setup

Ensure you have a client file (e.g. `src/supabase/client.js`):

```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase env vars missing. Auth/DB may fail.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export function handleSupabaseError(err, context = '') {
  return {
    message: err?.message || 'Unknown error',
    code: err?.code,
    shouldRetry: err?.code === 'PGRST301' || err?.status === 408,
    context
  }
}

export async function checkSupabaseConnection() {
  try {
    const { error } = await supabase.from('_health').select('*').limit(1).maybeSingle()
    if (error && error.code !== '42P01') return { ok: false, error: error.message }
    return { ok: true }
  } catch (e) {
    return { ok: false, error: e.message }
  }
}
```

Install the SDK if needed:

```bash
npm install @supabase/supabase-js
```

---

## 4. Testing Authentication

### A. Sign up (email/password)

1. In Supabase Dashboard → **Authentication** → **Providers** → enable **Email**
2. Optionally disable “Confirm email” for faster local testing
3. In your app, run:

```js
const { data, error } = await supabase.auth.signUp({
  email: 'test@example.com',
  password: 'securepassword123',
  options: { data: { full_name: 'Test User', role: 'tutor' } }
})
```

4. Check **Authentication** → **Users** in the dashboard; user should appear

### B. Sign in (email/password)

```js
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'test@example.com',
  password: 'securepassword123'
})
```

### C. Session persistence

```js
const { data: { session } } = await supabase.auth.getSession()
// session should have user, access_token, refresh_token
```

### D. Listen for auth changes

```js
supabase.auth.onAuthStateChange((event, session) => {
  console.log(event, session?.user?.email)
})
```

### E. Google OAuth (optional)

1. Supabase Dashboard → **Authentication** → **Providers** → **Google**
2. Enable and add Google OAuth credentials
3. Add `http://localhost:5173` (and prod URL) to **Redirect URLs**
4. Use:

```js
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: { redirectTo: 'http://localhost:5173/confirm-email' }
})
```

---

## 5. Database Tables & RLS

### Create tables

Use the SQL Editor in Supabase, or migrations:

1. **Migrations** (optional): `npx supabase migration new init`
2. Write SQL in `supabase/migrations/` and run `npx supabase db push` or run it directly in the SQL Editor

Example `profiles` table linked to Auth:

```sql
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  full_name text,
  role text default 'unsigned',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Users can read their own profile
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.raw_user_meta_data->>'email',
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'unsigned')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### Test database access

```js
// After sign-in
const { data, error } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', session.user.id)
  .single()
```

---

## 6. Storage (Documents)

1. Supabase Dashboard → **Storage** → **New bucket**
2. Name it (e.g. `documents`), choose public or private
3. Add RLS policies in **Storage** → bucket → **Policies**

Test upload:

```js
const { data, error } = await supabase.storage
  .from('documents')
  .upload(`user-${userId}/file.pdf`, file, { upsert: true })
```

---

## 7. Realtime (Messaging)

1. Enable Realtime for your table: **Database** → **Replication** → turn on for the table
2. Or use the Realtime API for custom channels

Test subscription:

```js
const channel = supabase
  .channel('messages')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
    console.log('New message:', payload.new)
  })
  .subscribe()
```

---

## 8. Quick Checklist for “Auth is Good to Go”

- [ ] `.env.local` has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- [ ] `supabase.auth.signUp()` creates a user and it appears in Dashboard → **Authentication** → **Users**
- [ ] `supabase.auth.signInWithPassword()` returns a session
- [ ] `supabase.auth.getSession()` returns session after page reload
- [ ] `supabase.auth.signOut()` clears the session
- [ ] Profile (or equivalent) is created on signup via trigger
- [ ] RLS policies allow users to read/update their own data
- [ ] If using OAuth: redirect URLs include `http://localhost:5173`

---

## 9. Separate Dev vs Prod Projects

**Recommended:** Use two Supabase projects:

| Environment | Project name   | Use case                    |
|-------------|----------------|-----------------------------|
| Development | `tutor-insight-dev` | Local + staging testing     |
| Production  | `tutor-insight-prod` | Live traffic                |

- Local: `.env.local` points to dev project
- Vercel: set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in project settings to prod

This keeps test data and experiments away from production.

---

## 10. Supabase CLI (Optional)

```bash
npm install -g supabase   # or: npx supabase
supabase login
supabase link --project-ref <your-project-ref>
supabase db pull          # pull schema
supabase db diff          # see local changes
supabase db push          # push migrations
supabase gen types typescript --local > src/types/database.types.ts  # generate types
```

---

## 11. Common Issues

| Issue | Fix |
|-------|-----|
| "Invalid API key" | Check `.env.local` and that keys match the project |
| RLS blocks reads | Add/check policies for `auth.uid()` |
| Session lost on refresh | Supabase stores in `localStorage`; ensure you're not clearing it |
| CORS errors | Add `http://localhost:5173` to allowed origins in Supabase Dashboard → **Settings** → **API** |
| "relation does not exist" | Run migrations or create tables in SQL Editor |
| Email confirmation required | Disable in **Authentication** → **Providers** → **Email** for dev |

---

## 12. Integration With Your App

Right now `AuthContext` uses `apiClient` (Express API). To use Supabase auth:

1. Switch `AuthContext` to call `supabase.auth.signInWithPassword()`, `supabase.auth.getSession()`, etc.
2. Use `supabase.auth.onAuthStateChange()` for session sync
3. Optionally keep `apiClient` for any endpoints that still talk to the Express API during migration

The `useSupabase` hook already wraps Supabase; you mainly need to wire `AuthContext` to Supabase instead of the custom API.
