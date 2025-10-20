-- TransparencED Database Schema
-- This file contains the complete database schema for the TransparencED platform
-- TODO: Implement these tables in Supabase

-- Users and Authentication
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT,
    last_name TEXT,
    role TEXT NOT NULL CHECK (role IN ('admin', 'tutor', 'parent', 'student')),
    status TEXT DEFAULT 'pending' CHECK (status IN ('active', 'pending', 'suspended', 'inactive')),
    phone TEXT,
    time_zone TEXT DEFAULT 'America/Chicago',
    bio TEXT, -- for tutors and students
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE,
    -- Additional fields based on role
    subjects TEXT[], -- for tutors
    hourly_rate DECIMAL(10,2), -- for tutors
    experience TEXT, -- for tutors
    education TEXT, -- for tutors
    grade_level INTEGER, -- for students
    school TEXT, -- for students
    learning_style TEXT, -- for students: 'visual', 'auditory', 'kinesthetic', 'reading'
    study_time_preference TEXT, -- for students: 'morning', 'afternoon', 'evening', 'night'
    session_length_preference INTEGER, -- for students: in minutes (30, 45, 60, 90, 120)
    parent_id UUID REFERENCES profiles(id), -- for students
    department TEXT -- for admins
);

-- User Preferences and Notification Settings
CREATE TABLE user_preferences (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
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
    profile_visibility TEXT DEFAULT 'private' CHECK (profile_visibility IN ('private', 'limited', 'public')),
    show_progress BOOLEAN DEFAULT true,
    allow_messages BOOLEAN DEFAULT true,
    two_factor_enabled BOOLEAN DEFAULT false,
    -- System preferences
    maintenance_mode BOOLEAN DEFAULT false, -- admins only
    auto_backup BOOLEAN DEFAULT true, -- admins only
    session_timeout INTEGER DEFAULT 30, -- admins only, in minutes
    max_users INTEGER DEFAULT 1000, -- admins only
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Resources and Handbooks
CREATE TABLE resources (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('handbook', 'guide', 'video', 'template')),
    file_url TEXT,
    video_url TEXT,
    audience TEXT[] NOT NULL, -- ['tutor', 'admin', 'parent', 'student']
    uploaded_by UUID REFERENCES profiles(id),
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    estimated_time TEXT,
    tags TEXT[],
    is_active BOOLEAN DEFAULT true
);

-- Resource Completions
CREATE TABLE resource_completions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    resource_id UUID REFERENCES resources(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status TEXT DEFAULT 'completed' CHECK (status IN ('completed', 'in_progress')),
    UNIQUE(resource_id, user_id)
);

-- Contracts
CREATE TABLE contracts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    version TEXT NOT NULL,
    description TEXT,
    audience TEXT[] NOT NULL,
    file_url TEXT NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deadline DATE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'expired', 'archived')),
    sections TEXT[]
);

-- Contract Acceptances
CREATE TABLE contract_acceptances (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    accepted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    signature TEXT NOT NULL,
    device_fingerprint TEXT,
    ip_address INET,
    UNIQUE(contract_id, user_id)
);

-- CRM - Students
CREATE TABLE students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    grade INTEGER,
    subjects TEXT[],
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'active', 'inactive')),
    source TEXT,
    parent_name TEXT,
    parent_email TEXT,
    parent_phone TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_contact TIMESTAMP WITH TIME ZONE,
    assigned_tutor_id UUID REFERENCES profiles(id)
);

-- CRM - Tutors
CREATE TABLE tutors (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    subjects TEXT[],
    hourly_rate DECIMAL(10,2),
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'interviewed', 'approved', 'active', 'inactive')),
    experience TEXT,
    education TEXT,
    availability TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_contact TIMESTAMP WITH TIME ZONE,
    managed_by UUID REFERENCES profiles(id)
);

-- Jobs (Student-Tutor relationships)
CREATE TABLE jobs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    tutor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'cancelled')),
    start_date DATE,
    planned_cadence_days INTEGER DEFAULT 7,
    total_sessions INTEGER,
    completed_sessions INTEGER DEFAULT 0,
    next_session TIMESTAMP WITH TIME ZONE,
    last_session TIMESTAMP WITH TIME ZONE,
    average_rating DECIMAL(3,2),
    progress INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions
CREATE TABLE sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    tutor_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE NOT NULL,
    duration INTEGER, -- in minutes
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled', 'missed')),
    location TEXT DEFAULT 'online',
    zoom_meeting_id TEXT,
    notes TEXT,
    homework TEXT,
    next_session TIMESTAMP WITH TIME ZONE,
    recurring BOOLEAN DEFAULT false,
    cadence INTEGER, -- days between sessions
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Notes System
CREATE TABLE notes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    student_id UUID REFERENCES students(id) ON DELETE CASCADE,
    type TEXT DEFAULT 'session_notes' CHECK (type IN ('session_notes', 'parent_communication', 'session_planning', 'resource_recommendation', 'behavioral_notes')),
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Communication Platform
CREATE TABLE messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    from_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    to_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    type TEXT DEFAULT 'email' CHECK (type IN ('email', 'notification', 'system')),
    priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'forwarded', 'sent', 'draft')),
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    read_at TIMESTAMP WITH TIME ZONE,
    attachments JSONB,
    tags TEXT[],
    is_starred BOOLEAN DEFAULT false,
    is_archived BOOLEAN DEFAULT false,
    job_id UUID REFERENCES jobs(id),
    session_id UUID REFERENCES sessions(id)
);

-- Email Templates
CREATE TABLE email_templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    variables TEXT[],
    success_rate DECIMAL(5,2),
    usage_count INTEGER DEFAULT 0,
    last_used TIMESTAMP WITH TIME ZONE,
    tags TEXT[],
    is_default BOOLEAN DEFAULT false,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- TransparencED Guide Modules
CREATE TABLE guide_modules (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    difficulty TEXT DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    estimated_time TEXT,
    total_steps INTEGER,
    thumbnail_url TEXT,
    video_url TEXT,
    prerequisites UUID[],
    tags TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Guide Steps
CREATE TABLE guide_steps (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    module_id UUID REFERENCES guide_modules(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('video', 'interactive', 'reading')),
    duration TEXT,
    content TEXT,
    video_url TEXT,
    tasks TEXT[],
    resources JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Guide Completions
CREATE TABLE guide_completions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    module_id UUID REFERENCES guide_modules(id) ON DELETE CASCADE,
    step_id UUID REFERENCES guide_steps(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(module_id, step_id, user_id)
);

-- User Permissions
CREATE TABLE user_permissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    permission TEXT NOT NULL,
    granted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    granted_by UUID REFERENCES profiles(id),
    UNIQUE(user_id, permission)
);

-- Audit Logs
CREATE TABLE audit_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id),
    action TEXT NOT NULL,
    description TEXT,
    metadata JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_status ON profiles(status);
CREATE INDEX idx_user_preferences_user_id ON user_preferences(user_id);
CREATE INDEX idx_resources_audience ON resources USING GIN(audience);
CREATE INDEX idx_resources_type ON resources(type);
CREATE INDEX idx_sessions_tutor_id ON sessions(tutor_id);
CREATE INDEX idx_sessions_student_id ON sessions(student_id);
CREATE INDEX idx_sessions_start_time ON sessions(start_time);
CREATE INDEX idx_messages_from_id ON messages(from_id);
CREATE INDEX idx_messages_to_id ON messages(to_id);
CREATE INDEX idx_messages_status ON messages(status);
CREATE INDEX idx_notes_author_id ON notes(author_id);
CREATE INDEX idx_notes_student_id ON notes(student_id);
CREATE INDEX idx_notes_type ON notes(type);

-- Helper functions (must be created BEFORE policies that use them)
-- Function to check if current user is admin (bypasses RLS)
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM profiles 
        WHERE id = auth.uid() AND role = 'admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contract_acceptances ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE tutors ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE guide_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE guide_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE guide_completions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Example RLS policies (Fixed - no infinite recursion)
-- Profiles: Users can view their own data, admins handled by SECURITY DEFINER function
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON profiles
    FOR SELECT USING (is_admin());

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- Resources are visible based on audience
CREATE POLICY "Resources visible by audience" ON resources
    FOR SELECT USING (
        is_admin() OR
        EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = ANY(audience))
    );

-- Sessions are visible to tutors and their students
CREATE POLICY "Sessions visible to participants" ON sessions
    FOR SELECT USING (
        tutor_id = auth.uid() OR
        student_id IN (SELECT id FROM students WHERE assigned_tutor_id = auth.uid()) OR
        is_admin()
    );

-- Messages are visible to sender and recipient
CREATE POLICY "Messages visible to participants" ON messages
    FOR SELECT USING (
        from_id = auth.uid() OR 
        to_id = auth.uid() OR 
        is_admin()
    );

-- User preferences are only accessible to the owner
CREATE POLICY "Users can manage own preferences" ON user_preferences
    FOR ALL USING (auth.uid() = user_id);

-- Functions for common operations
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON user_preferences
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notes_updated_at BEFORE UPDATE ON notes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_guide_modules_updated_at BEFORE UPDATE ON guide_modules
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to log user actions
CREATE OR REPLACE FUNCTION log_user_action(
    action_name TEXT,
    action_description TEXT,
    action_metadata JSONB DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO audit_logs (user_id, action, description, metadata, ip_address, user_agent)
    VALUES (
        auth.uid(),
        action_name,
        action_description,
        action_metadata,
        inet_client_addr(),
        current_setting('request.headers', true)::json->>'user-agent'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;



