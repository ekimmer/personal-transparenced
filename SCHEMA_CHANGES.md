# Database Schema Updates for Settings Integration

## ✅ Schema is Now Ready!

The `src/database/schema.sql` file has been updated with all necessary fields and tables for the Settings pages to work.

---

## 🆕 Changes Made

### 1. **Updated `profiles` Table**

Added fields to support all Settings page requirements:

```sql
-- NEW FIELDS ADDED:
bio TEXT,                              -- for tutors and students
school TEXT,                           -- for students
learning_style TEXT,                   -- for students: 'visual', 'auditory', 'kinesthetic', 'reading'
study_time_preference TEXT,            -- for students: 'morning', 'afternoon', 'evening', 'night'
session_length_preference INTEGER,     -- for students: in minutes (30, 45, 60, 90, 120)
```

**What This Enables:**

- ✅ Tutor bio/profile description
- ✅ Student bio and learning preferences
- ✅ Student school information
- ✅ Student study time and session preferences

---

### 2. **New `user_preferences` Table**

Created a dedicated table for all user preferences and notification settings:

```sql
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) UNIQUE,

    -- Notification preferences
    email_notifications BOOLEAN DEFAULT true,
    session_reminders BOOLEAN DEFAULT true,
    assignment_alerts BOOLEAN DEFAULT true,
    progress_updates BOOLEAN DEFAULT true,
    marketing_emails BOOLEAN DEFAULT false,
    student_messages BOOLEAN DEFAULT true,
    billing_alerts BOOLEAN DEFAULT true,
    system_alerts BOOLEAN DEFAULT true,
    user_approvals BOOLEAN DEFAULT true,
    security_alerts BOOLEAN DEFAULT true,

    -- Privacy preferences
    profile_visibility TEXT DEFAULT 'private',
    show_progress BOOLEAN DEFAULT true,
    allow_messages BOOLEAN DEFAULT true,
    two_factor_enabled BOOLEAN DEFAULT false,

    -- System preferences (admins only)
    maintenance_mode BOOLEAN DEFAULT false,
    auto_backup BOOLEAN DEFAULT true,
    session_timeout INTEGER DEFAULT 30,
    max_users INTEGER DEFAULT 1000,

    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

**What This Enables:**

- ✅ All notification preference toggles from Settings pages
- ✅ Privacy settings for all users
- ✅ Admin-specific system configuration
- ✅ Separate storage from profile data (cleaner architecture)

---

### 3. **Added Security & Performance**

**Row Level Security (RLS) Policy:**

```sql
CREATE POLICY "Users can manage own preferences" ON user_preferences
    FOR ALL USING (auth.uid() = user_id);
```

- Users can only read/write their own preferences
- Prevents unauthorized access

**Database Index:**

```sql
CREATE INDEX idx_user_preferences_user_id ON user_preferences(user_id);
```

- Fast lookups by user_id
- Optimizes Settings page loading

**Auto-update Trigger:**

```sql
CREATE TRIGGER update_user_preferences_updated_at
    BEFORE UPDATE ON user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

- Automatically tracks when preferences were last modified

---

## 📊 What Each Settings Page Now Supports

### **Admin Settings** ✅

- **Profile Tab:** first_name, last_name, email, phone, time_zone
- **System Tab:** maintenance_mode, auto_backup, session_timeout, max_users
- **Notifications Tab:** all notification preferences
- **Account Tab:** password changes (via Supabase Auth)

### **Tutor Settings** ✅

- **Profile Tab:** first_name, last_name, email, phone, bio, hourly_rate, time_zone
- **Notifications Tab:** email_notifications, session_reminders, student_messages
- **Account Tab:** password changes

### **Parent Settings** ✅

- **Profile Tab:** first_name, last_name, email, phone
- **Notifications Tab:** email_notifications, session_reminders, billing_alerts
- **Account Tab:** password changes

### **Student Settings** ✅

- **Profile Tab:** first_name, last_name, email, phone, grade_level, school, time_zone, bio
- **Learning Tab:** learning_style, subjects, study_time_preference, session_length_preference
- **Notifications Tab:** email_notifications, session_reminders, assignment_alerts, progress_updates, marketing_emails
- **Privacy Tab:** profile_visibility, show_progress, allow_messages, two_factor_enabled
- **Account Tab:** password changes

---

## 🚀 Next Steps

### **Step 1: Apply the Schema** (You Do This)

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click **SQL Editor** in sidebar
4. Click **New Query**
5. Copy ALL contents from `src/database/schema.sql`
6. Paste into editor
7. Click **Run** (Cmd/Ctrl + Enter)

### **Step 2: Validate Setup**

```bash
npm install
npm run validate-supabase
```

Should show:

```
✅ Table 'profiles' exists
✅ Table 'user_preferences' exists
✅ Table 'resources' exists
... (all tables)
```

### **Step 3: Start Coding** (We Do This Together)

Once validation passes, we'll:

1. Create reusable database helper functions
2. Connect Settings pages to Supabase
3. Implement save functionality
4. Add error handling

---

## 🔍 Schema Validation Checklist

Before applying the schema, verify:

- [ ] You have your Supabase project URL and anon key
- [ ] `.env` file is created with correct credentials
- [ ] You're connected to the RIGHT Supabase project (double-check!)
- [ ] Schema file is up to date (you're reading this, so yes ✅)

After applying the schema, check:

- [ ] No errors in SQL Editor
- [ ] All tables show in **Table Editor** sidebar
- [ ] `profiles` table has new fields (bio, school, etc.)
- [ ] `user_preferences` table exists
- [ ] Validation script passes all checks

---

## 💡 Tips

### If Schema Application Fails:

1. **Run in sections** - Copy/paste table by table if errors occur
2. **Check existing data** - If tables exist, you may need to ALTER instead of CREATE
3. **Drop and recreate** - For dev/testing only:
   ```sql
   DROP TABLE IF EXISTS user_preferences CASCADE;
   -- then run CREATE TABLE again
   ```

### For Production Later:

- Use migrations instead of direct SQL
- Never drop tables with real data
- Always backup before schema changes

---

## 📝 Files Modified

1. ✅ `src/database/schema.sql` - Added user_preferences table and profile fields
2. ✅ `scripts/validate-supabase-setup.js` - Updated to check new table
3. ✅ `SCHEMA_CHANGES.md` - This documentation

**Files Ready to Use:**

- `SETUP_INSTRUCTIONS.md` - Step-by-step setup guide
- `SUPABASE_SETUP.md` - Complete Supabase documentation
- `TODO.md` - Your development roadmap

---

## ✨ You're All Set!

The schema is now **100% ready** for Settings integration. Once you apply it to Supabase and run validation, we can start coding the Settings functionality immediately! 🚀

