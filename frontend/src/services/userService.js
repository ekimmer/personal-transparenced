/**
 * User Service - Handles all user profile and preferences database operations
 */

import apiClient from './apiClient'

/**
 * Get user profile by ID
 * Note: Uses current user endpoint - for other users, admin endpoint needed
 */
export const getUserProfile = async (userId) => {
  try {
    // For now, get current user profile
    // TODO: Create endpoint /api/users/:id for getting other users' profiles (admin only)
    const { user, error } = await apiClient.auth.getUser()

    if (error) throw error
    if (!user) throw new Error('User not found')
    
    // Map API user to profile format
    const profile = {
      id: user._id || user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      full_name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
      role: user.role,
      company: user.company,
      country: user.country,
      timeZone: user.timeZone,
      bio: user.bio,
      username: user.username,
      profilePicture: user.profilePicture,
      isEmailVerified: user.isEmailVerified,
    }
    
    return { data: profile, error: null }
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
    const { user, error } = await apiClient.auth.updateUser(updates)

    if (error) throw error
    
    // Map API user to profile format
    const profile = user ? {
      id: user._id || user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      full_name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
      role: user.role,
      company: user.company,
      country: user.country,
      timeZone: user.timeZone,
      bio: user.bio,
      username: user.username,
      profilePicture: user.profilePicture,
      isEmailVerified: user.isEmailVerified,
    } : null
    
    return { data: profile, error: null }
  } catch (error) {
    console.error('Error updating user profile:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Get user preferences
 * TODO: Create /api/user/preferences endpoint in API
 */
export const getUserPreferences = async (userId) => {
  try {
    // TODO: Implement preferences endpoint in API
    // For now, return default preferences
    const defaultPreferences = {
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
    }
    
    return { data: defaultPreferences, error: null }
  } catch (error) {
    console.error('Error fetching user preferences:', error)
    return { data: null, error: error.message || String(error) }
  }
}

/**
 * Create default preferences for a new user
 * TODO: Implement in API
 */
export const createDefaultPreferences = async (userId) => {
  return getUserPreferences(userId)
}

/**
 * Update user preferences
 * TODO: Create /api/user/preferences endpoint in API
 */
export const updateUserPreferences = async (userId, updates) => {
  try {
    // TODO: Implement preferences update endpoint
    console.warn('Preferences update not yet implemented in API')
    return { data: updates, error: null }
  } catch (error) {
    console.error('Error updating user preferences:', error)
    return { data: null, error: error.message }
  }
}

/**
 * Update user password
 * TODO: Create /api/user/password endpoint in API
 */
export const updateUserPassword = async (newPassword) => {
  try {
    // TODO: Implement password update endpoint
    const { data, error } = await apiClient.request('/api/user/password', {
      method: 'PUT',
      body: JSON.stringify({ password: newPassword }),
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
 * Update user email
 * Uses API email change flow
 */
export const updateUserEmail = async (newEmail) => {
  try {
    // Use the email change request endpoint
    const { data, error } = await apiClient.request('/api/requestEmailChange', {
      method: 'POST',
      body: JSON.stringify({ email: newEmail }),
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
