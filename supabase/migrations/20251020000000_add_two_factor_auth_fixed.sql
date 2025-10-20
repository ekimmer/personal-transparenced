-- Two-Factor Authentication Migration (Fixed for existing schema)
-- This migration adds support for TOTP-based 2FA

-- First, add missing 2FA columns to user_preferences (if they don't exist)
-- Note: two_factor_enabled already exists, so we only add the new ones
ALTER TABLE public.user_preferences 
ADD COLUMN IF NOT EXISTS two_factor_verified BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS require_2fa_setup BOOLEAN DEFAULT true;

-- Create table for 2FA secrets and recovery codes
CREATE TABLE IF NOT EXISTS public.two_factor_auth (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
    totp_secret text NOT NULL, -- Encrypted TOTP secret
    backup_codes text[], -- Array of hashed backup codes
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    last_used_at timestamp with time zone,
    failed_attempts integer DEFAULT 0,
    locked_until timestamp with time zone
);

-- Create table for 2FA audit logs
CREATE TABLE IF NOT EXISTS public.two_factor_logs (
    id bigserial PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    action text NOT NULL, -- 'enabled', 'disabled', 'verified', 'failed', 'backup_used'
    success boolean NOT NULL,
    ip_address inet,
    user_agent text,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.two_factor_auth ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.two_factor_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies for two_factor_auth
CREATE POLICY "Users can view own 2FA settings" 
    ON public.two_factor_auth FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own 2FA settings" 
    ON public.two_factor_auth FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own 2FA settings" 
    ON public.two_factor_auth FOR UPDATE 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own 2FA settings" 
    ON public.two_factor_auth FOR DELETE 
    USING (auth.uid() = user_id);

-- RLS Policies for two_factor_logs
CREATE POLICY "Users can view own 2FA logs" 
    ON public.two_factor_logs FOR SELECT 
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own 2FA logs" 
    ON public.two_factor_logs FOR INSERT 
    WITH CHECK (auth.uid() = user_id);

-- Admins can view all 2FA logs (for security monitoring)
CREATE POLICY "Admins can view all 2FA logs" 
    ON public.two_factor_logs FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM public.profiles 
            WHERE profiles.id = auth.uid() 
            AND profiles.role = 'admin'
        )
    );

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_two_factor_auth_user_id ON public.two_factor_auth(user_id);
CREATE INDEX IF NOT EXISTS idx_two_factor_logs_user_id ON public.two_factor_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_two_factor_logs_created_at ON public.two_factor_logs(created_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_two_factor_auth_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_two_factor_auth_updated_at_trigger ON public.two_factor_auth;
CREATE TRIGGER update_two_factor_auth_updated_at_trigger
    BEFORE UPDATE ON public.two_factor_auth
    FOR EACH ROW
    EXECUTE FUNCTION update_two_factor_auth_updated_at();

-- Grant permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON public.two_factor_auth TO authenticated;
GRANT SELECT, INSERT ON public.two_factor_logs TO authenticated;
GRANT SELECT, UPDATE ON public.user_preferences TO authenticated;

-- Comment on tables and columns
COMMENT ON TABLE public.two_factor_auth IS 'Stores TOTP secrets and recovery codes for two-factor authentication';
COMMENT ON COLUMN public.two_factor_auth.totp_secret IS 'Base32 encoded TOTP secret key (encrypted)';
COMMENT ON COLUMN public.two_factor_auth.backup_codes IS 'Hashed backup recovery codes';
COMMENT ON COLUMN public.two_factor_auth.failed_attempts IS 'Number of consecutive failed verification attempts';
COMMENT ON COLUMN public.two_factor_auth.locked_until IS 'Timestamp until which the account is locked due to failed attempts';

COMMENT ON TABLE public.two_factor_logs IS 'Audit log for all 2FA-related activities';
COMMENT ON COLUMN public.user_preferences.two_factor_enabled IS '2FA enrollment status';
COMMENT ON COLUMN public.user_preferences.two_factor_verified IS 'Whether 2FA setup has been completed';
COMMENT ON COLUMN public.user_preferences.require_2fa_setup IS 'If true, user must complete 2FA setup before accessing the platform';

