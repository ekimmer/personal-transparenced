/**
 * Direct Fetch Service - Bypass Supabase client to test raw API
 */

const SUPABASE_URL = 'https://jvlifssqiuezbqcwdmxf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2bGlmc3NxaXVlemJxY3dkbXhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5MjA5MDAsImV4cCI6MjA2NzQ5NjkwMH0.WanzW_hlLxBFElN4yLerBWUp96UQrDiIiNNmGZRXlTM';

const getAuthHeaders = () => {
  // Get auth token from localStorage
  const supabaseAuth = localStorage.getItem('sb-jvlifssqiuezbqcwdmxf-auth-token');
  const authData = supabaseAuth ? JSON.parse(supabaseAuth) : null;
  const accessToken = authData?.access_token;
  
  return {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${accessToken || SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation'
  };
};

export const directFetchProfile = async (userId) => {
  try {
    const url = `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}&select=*`;
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    return { data: data[0] || null, error: response.ok ? null : data };
  } catch (error) {
    console.error('Error fetching profile:', error);
    return { data: null, error: error.message };
  }
};

export const directFetchPreferences = async (userId) => {
  try {
    const url = `${SUPABASE_URL}/rest/v1/user_preferences?user_id=eq.${userId}&select=*`;
    const response = await fetch(url, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    
    // If no preferences exist (empty array), return null
    if (Array.isArray(data) && data.length === 0) {
      return { data: null, error: { code: 'PGRST116', message: 'No rows found' } };
    }
    
    return { data: data[0] || null, error: response.ok ? null : data };
  } catch (error) {
    console.error('Error fetching preferences:', error);
    return { data: null, error: error.message };
  }
};

export const directUpdateProfile = async (userId, updates) => {
  try {
    const url = `${SUPABASE_URL}/rest/v1/profiles?id=eq.${userId}`;
    const response = await fetch(url, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Profile updated successfully');
    }
    
    return { data: data[0] || data, error: response.ok ? null : data };
  } catch (error) {
    console.error('Error updating profile:', error);
    return { data: null, error: error.message };
  }
};

export const directUpdatePreferences = async (userId, updates) => {
  try {
    const url = `${SUPABASE_URL}/rest/v1/user_preferences?user_id=eq.${userId}`;
    const response = await fetch(url, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Preferences updated successfully');
    }
    
    return { data: data[0] || data, error: response.ok ? null : data };
  } catch (error) {
    console.error('Error updating preferences:', error);
    return { data: null, error: error.message };
  }
};

export const directCreatePreferences = async (userId) => {
  try {
    const url = `${SUPABASE_URL}/rest/v1/user_preferences`;
    
    const defaultPreferences = {
      user_id: userId,
      email_notifications: true,
      session_reminders: true,
      assignment_alerts: true,
      progress_updates: true,
      marketing_emails: false,
      student_messages: true,
      billing_alerts: true,
      system_alerts: true,
      user_approvals: true,
      security_alerts: true,
      profile_visibility: 'private',
      show_progress: true,
      allow_messages: true,
      two_factor_enabled: false,
      maintenance_mode: false,
      auto_backup: true,
      session_timeout: 30,
      max_users: 1000
    };
    
    const response = await fetch(url, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(defaultPreferences)
    });
    
    const data = await response.json();
    
    if (response.ok) {
      console.log('✅ Default preferences created');
    }
    
    return { data: data[0] || data, error: response.ok ? null : data };
  } catch (error) {
    console.error('Error creating preferences:', error);
    return { data: null, error: error.message };
  }
};

