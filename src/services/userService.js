/**
 * User Service - Handles all user profile and preferences database operations
 */

import { supabase } from '../supabase/client'

/**
 * Get user profile by ID
 */
export const getUserProfile = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error fetching user profile:', error)
    return { data: null, error: error.message || String(error) }
  }
}

/**
 * Update user profile
 */
export const updateUserProfile = async (userId, updates) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error updating user profile:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Get user preferences
 * Creates default preferences if none exist
 */
export const getUserPreferences = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .select('*')
      .eq('user_id', userId)
      .single()

    // If no preferences exist, create default ones
    if (error && error.code === 'PGRST116') {
      return await createDefaultPreferences(userId)
    }

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error fetching user preferences:', error)
    return { data: null, error: error.message || String(error) }
  }
}

/**
 * Create default preferences for a new user
 */
export const createDefaultPreferences = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .insert({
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
        two_factor_verified: false,
        require_2fa_setup: false,
        maintenance_mode: false,
        auto_backup: true,
        session_timeout: 30,
        max_users: 1000
      })
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error creating default preferences:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Update user preferences
 */
export const updateUserPreferences = async (userId, updates) => {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .update(updates)
      .eq('user_id', userId)
      .select()
      .single()

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error updating user preferences:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Update user password using Supabase Auth
 */
export const updateUserPassword = async (newPassword) => {
  try {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword
    })

    if (error) throw error
    console.log('✅ Password updated successfully')
    return { data, error: null }
  } catch (error) {
    console.error('❌ Password update failed:', error.message)
    return { data: null, error: error.message }
  }
}

/**
 * Update user email using Supabase Auth
 */
export const updateUserEmail = async (newEmail) => {
  try {
    const { data, error } = await supabase.auth.updateUser({
      email: newEmail
    })

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    console.error('Error updating email:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Get combined user data (profile + preferences)
 */
export const getUserData = async (userId) => {
  try {
    const [profileResult, preferencesResult] = await Promise.all([
      getUserProfile(userId),
      getUserPreferences(userId)
    ])

    if (profileResult.error) {
      throw new Error(profileResult.error)
    }

    // Preferences error is OK if they don't exist yet (will be created on first save)
    return {
      profile: profileResult.data,
      preferences: preferencesResult.data || null,
      error: null
    }
  } catch (error) {
    console.error('Error loading user data:', error)
    return {
      profile: null,
      preferences: null,
      error: error.message
    }
  }
}

/**
 * Save all user settings (profile + preferences)
 */
export const saveUserSettings = async (userId, { profile, preferences }) => {
  try {
    const results = {}

    // Update profile if provided
    if (profile && Object.keys(profile).length > 0) {
      const profileResult = await updateUserProfile(userId, profile)
      if (profileResult.error) throw new Error(profileResult.error)
      results.profile = profileResult.data
    }

    // Update preferences if provided
    if (preferences && Object.keys(preferences).length > 0) {
      const preferencesResult = await updateUserPreferences(userId, preferences)
      if (preferencesResult.error) {
        // If preferences don't exist, create them
        if (preferencesResult.error.includes('0 rows')) {
          const createResult = await createDefaultPreferences(userId)
          if (createResult.error) throw new Error(createResult.error)
          // Now update with the provided values
          const updateResult = await updateUserPreferences(userId, preferences)
          if (updateResult.error) throw new Error(updateResult.error)
          results.preferences = updateResult.data
        } else {
          throw new Error(preferencesResult.error)
        }
      } else {
        results.preferences = preferencesResult.data
      }
    }

    return { data: results, error: null }
  } catch (error) {
    console.error('Error saving user settings:', error)
    return { data: null, error: error.message }
  }
}
