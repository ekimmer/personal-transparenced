# Flow: Signup → Identity → DynamoDB User → Profile

See also: **data-model-relations.md** for where to store relations (admin↔tutors, tutor↔students, parent↔student) and **available_times**.

## Intended flow (from backend.txt)

1. **Sign up (Cognito)**  
   User signs up with email/password (or Hosted UI). Cognito creates an identity and returns a **sub** (user id). No profile in DynamoDB yet.

2. **Create user record**  
   After signup (or after email confirmation), something must create the DynamoDB user (and for owner: org + user_org):
   - **Option A:** Post-confirmation Lambda (runs after email confirm) writes to DynamoDB users table (and optionally entities for org/user_org).
   - **Option B:** Frontend, after first login, calls your API to create the user (e.g. `PUT /users/{userId}` or a dedicated `POST /onboarding` that creates user + org + user_org).

3. **Fill out information**  
   User completes profile (display name, phone, org details, etc.):
   - Frontend calls `PUT /users/{userId}` with body `{ email, display_name, phone, ... }`.
   - `userId` = Cognito **sub** from the auth user (e.g. `useUser().user.id`).

---

## What exists today

| Step | Current state |
|------|----------------|
| 1. Sign up | ✅ Cognito (OIDC Hosted UI or custom). Frontend gets `user.id` = Cognito `sub` from `useUser().user`. |
| 2. Create user | ❌ **Not wired.** Post-confirmation Lambda only adds the user to a Cognito group; it does **not** write to DynamoDB. No frontend call yet to create the user. |
| 3. Fill out info | ✅ Backend ready: `PUT /users/{userId}` (Lambda) create/updates the user in the **users** table. Frontend does not call it yet. |

So: **identity** exists after signup; **DynamoDB user** is only created when something calls `PUT /users/{userId}` (or you add that to post-confirmation).

---

## End-to-end flow you can implement

### Option A: Frontend creates user on first use

1. User signs up and confirms email → Cognito has the user; `user.id` = `sub`.
2. User logs in → frontend has `user` from `useUser()`.
3. On app load (or on first visit to a “profile” or “dashboard” route), frontend:
   - Calls `GET /users/{userId}` (your API Gateway + get-user Lambda).
   - If **404**: call `PUT /users/{userId}` with minimal body (e.g. `{ email: user.email, display_name: user.user_metadata?.display_name || '' }`) to create the record, then show “complete your profile” or GetStarted.
   - If **200**: use the returned profile; optionally show “edit profile” or skip onboarding.
4. “Filling out information” = user edits profile and frontend calls `PUT /users/{userId}` with the full profile (display_name, phone, etc.).

API base URL for these calls must be your API Gateway invoke URL (e.g. `VITE_API_URL` = `https://xxx.execute-api.region.amazonaws.com/dev`). Requests must be authenticated (e.g. Cognito JWT in `Authorization`); you’ll need to add a Cognito authorizer to API Gateway and pass the token from the frontend.

### Option B: Post-confirmation Lambda creates user

1. User signs up and confirms email.
2. Cognito triggers **post-confirmation** Lambda with the new user (e.g. `userName` = email/sub).
3. Lambda writes one item to the **users** table: `userId` = Cognito sub, `email` = from event, `created_at`, etc. (and optionally org + user_org for owner flow).
4. When user first logs in, frontend can call `GET /users/{userId}` and, if needed, `PUT /users/{userId}` to “fill out” the rest (display_name, phone, etc.).

So: **create user** = either first frontend `PUT` (Option A) or post-confirmation Lambda (Option B). **Filling out information** = `PUT /users/{userId}` with profile data, using Cognito **sub** as `userId`.

---

## Summary

- **Cognito** = identity only (sub, email, etc.).
- **DynamoDB user** = created when you either call `PUT /users/{userId}` from the frontend (Option A) or have post-confirmation Lambda write the user (Option B).
- **userId** everywhere = Cognito **sub** (available as `useUser().user.id` in the frontend).
- **Filling out information** = calling `PUT /users/{userId}` with the profile fields your **users** table and put-user Lambda expect.
