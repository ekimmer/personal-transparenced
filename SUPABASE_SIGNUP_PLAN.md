# Supabase Signup Integration Plan

All Supabase setup is done **in the Supabase Dashboard** (SQL Editor, Auth settings). No migrations or schema files in this repo.

---

## Phase 1: Supabase Dashboard Setup (you do this online)

### 1.1 Enable Email Auth

- Go to **Authentication** → **Providers**
- Ensure **Email** is enabled
- For faster dev: **Disable "Confirm email"** (toggle off) so users can sign in immediately without verifying. Re-enable for production.

### 1.2 Create `profiles` Table

In **SQL Editor**, run:

```sql
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  full_name text,
  role text default 'pending',
  phone text,
  timezone text,
  organization_name text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;

-- Users can read their own profile
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Service role can insert (for trigger)
create policy "Service role can insert profiles"
  on public.profiles for insert
  with check (true);
```

### 1.3 Trigger: Create Profile on Signup

In **SQL Editor**, run:

```sql
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role, phone, timezone, organization_name)
  values (
    new.id,
    new.raw_user_meta_data->>'email',
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'pending'),
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'timezone',
    new.raw_user_meta_data->>'organization_name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

> **Note:** The trigger runs as `security definer`, so it can insert into `profiles` even if RLS would block it. `raw_user_meta_data` is populated from `options.data` when you call `supabase.auth.signUp()`.

### 1.4 Site URL & Redirect URLs (for OAuth / email links)

- **Authentication** → **URL Configuration**
- **Site URL:** `http://localhost:5173` (dev) or your prod URL
- **Redirect URLs:** Add `http://localhost:5173/**` and your prod URL

---

## Phase 2: Frontend Code Changes (this repo)

### 2.1 AuthContext → Use Supabase

**Goal:** Replace `apiClient` with Supabase for auth.

| Current (apiClient) | New (Supabase) |
|---------------------|----------------|
| `apiClient.auth.signUp()` | `supabase.auth.signUp()` |
| `apiClient.auth.signInWithPassword()` | `supabase.auth.signInWithPassword()` |
| `apiClient.auth.getSession()` | `supabase.auth.getSession()` |
| `apiClient.auth.signOut()` | `supabase.auth.signOut()` |
| Poll every 60s for session | `supabase.auth.onAuthStateChange()` |

**User shape mapping:** Supabase returns `user` with `id`, `email`, `user_metadata`. Map to what your app expects: `{ id, email, role, isEmailVerified }`. Role comes from `profiles` (or `user_metadata.role` until profile is synced).

### 2.2 GetStarted → Call Signup + Save Profile Data

**Current:** `signup()` is commented out; form data is never sent.

**Plan:**
1. Call `signup({ fullName, email, password, role, phone, timezone, organizationName })`
2. AuthContext’s `signup` passes those extra fields into `options.data` for `supabase.auth.signUp()`
3. Trigger creates `profiles` row with that metadata
4. Later: update profile with Step 4/5 data (administrators, tutors) via `supabase.from('profiles').update()` if needed

### 2.3 Login Page

Login already uses `login({ email, password })` from AuthContext. Once AuthContext uses Supabase, login will work without further changes.

### 2.4 Role & Session

- **Role source:** After login, fetch `profiles` for `auth.uid()` to get `role`, or read from `user.user_metadata.role` (set at signup).
- **Pending users:** If `role === 'pending'`, you may want to block access or show “pending approval” (same logic you had with the old API).

---

## Phase 3: Optional Additions

### 3.1 Standalone Signup Page for Testing

Right now `/signup` routes to **GetStarted** (multi-step). If you want a quick **email + password only** test page:

- Add route `/signup-simple` → `Signup.jsx`
- Or temporarily point `/signup` to `Signup.jsx` instead of `GetStarted`

### 3.2 Google OAuth

- Supabase Dashboard → **Authentication** → **Providers** → **Google** → enable + add credentials
- Add redirect URLs
- `signInWithGoogle` in AuthContext → `supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })`

### 3.3 Email Confirmation (Production)

- Re-enable “Confirm email” in Auth
- Add `/confirm-email` (or similar) to handle the magic-link redirect
- Show “Check your email” after signup; on confirm, user lands back and is signed in

---

## Execution Order

1. **Supabase:** Create `profiles` table, trigger, RLS (Phase 1.2, 1.3)
2. **Supabase:** Auth settings – Email on, confirm off for dev (Phase 1.1)
3. **Supabase:** Site URL / Redirect URLs (Phase 1.4)
4. **Code:** AuthContext → Supabase (Phase 2.1)
5. **Code:** GetStarted → call signup with metadata (Phase 2.2)
6. **Test:** Signup at `/signup`, check **Authentication** → **Users** and **Table Editor** → **profiles**

---

## Quick Checklist

- [ ] `profiles` table created in Supabase
- [ ] RLS policies on `profiles`
- [ ] `handle_new_user` trigger on `auth.users`
- [ ] Email auth enabled, confirm disabled (dev)
- [ ] Site URL + Redirect URLs set
- [ ] AuthContext switched to Supabase
- [ ] GetStarted calls `signup()` with full metadata
- [ ] Test signup → user in Auth, row in `profiles`
