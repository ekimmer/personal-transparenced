# Where to store relations (admin ↔ tutors, tutor ↔ students, parent ↔ student ↔ tutor)

## Summary

- **User profile** (name, email, org name, time zone, available times) → **users** table (DynamoDB), keyed by `userId` (Cognito sub).
- **Org membership and role** (user X is admin/tutor/student/parent in org Y) → **entities** table as **user_org** items.
- **Who teaches whom / who is whose parent** → **entities** table as separate relationship items (e.g. tutor_student, parent_student).

---

## 1. Users table (profiles)

- **users** table: one item per person.
- Fields: `userId`, `email`, `display_name`, `phone`, `organization_name`, `time_zone`, `profile_complete`, `available_times`, `created_at`, `updated_at`.
- **available_times**: store as an array of objects, e.g.  
  `[ { "day": "monday", "start": "09:00", "end": "17:00" }, ... ]`  
  or by weekday with slots. No GSI needed if you always fetch the full user; if you need “find users available on Tuesday” later, add a GSI or a separate “schedules” structure then.

---

## 2. Entities table (orgs, membership, invites, relations)

Use the **entities** table (single-table design) with **PK/SK** and GSIs **ByOrg** and **ByEmailExpires**.

### user_org (user’s role in an org)

- **Purpose**: “User X has role R in org O” (admin, tutor, parent, student, owner).
- **Storage**: one item per (user, org) with role.
- **Keys**: e.g. `PK = USER#<user_id>`, `SK = ORG#<org_id>` (or `PK = user_id`, `SK = org_id` if you use plain ids).
- **Attributes**: `user_id`, `org_id`, `role`, `joined_at`, `invite_id` (optional).
- **Query “users in this org”**: use **ByOrg** GSI → `org_id` = PK, `user_id` = SK.

So: **admin ↔ tutors** = same org, different **user_org** items with `role` = admin vs tutor. List tutors in org = query ByOrg with that `org_id` and filter (or use a sort key pattern) by role.

### tutor ↔ student (who teaches whom)

- **Option A – Assignment items in entities**  
  One item per (tutor, student) per org, e.g.  
  `PK = ORG#<org_id>`, `SK = ASSIGNMENT#<tutor_id>#<student_id>`  
  and attributes `tutor_id`, `student_id`, `org_id`, `created_at`.  
  List students for a tutor: query PK = `ORG#<org_id>`, SK begins_with `ASSIGNMENT#<tutor_id>#`.

- **Option B – Denormalized on user_org**  
  On the **user_org** item for the student, store `assigned_tutor_id`.  
  List students for a tutor: query ByOrg for org, then filter items where `assigned_tutor_id` = tutor_id (or add a GSI later if needed).

Recommendation: **Option A** keeps “assignments” as first-class records and makes it easy to add metadata (start date, subject, etc.) later.

### parent ↔ student (and tutor)

- **Parent–student**: one item per (parent, student), e.g.  
  `PK = USER#<parent_id>`, `SK = CHILD#<student_id>`  
  with attributes `parent_id`, `student_id`, `org_id` (optional).  
  List children for a parent: query PK = `USER#<parent_id>`, SK begins_with `CHILD#`.

- **Who teaches that student (tutor)** comes from the assignment (tutor ↔ student) above; parent and tutor are linked only via the student and org.

So: **parent → student** and **tutor → student** (and **admin → tutors/students**) are all represented in the **entities** table; user-facing profile data stays in the **users** table.

---

## 3. Quick reference

| Relation            | Where to store        | How to query |
|---------------------|----------------------|--------------|
| User profile        | **users** table     | GetItem by `userId` |
| User in org (role)  | **entities** user_org | ByOrg GSI by `org_id` |
| Admin ↔ tutors      | Same org, user_org with role | ByOrg, filter role = admin / tutor |
| Tutor ↔ student     | **entities** assignment items | Query by org + tutor_id or student_id |
| Parent ↔ student    | **entities** parent–child items | Query PK = USER#parent_id, SK begins_with CHILD# |
