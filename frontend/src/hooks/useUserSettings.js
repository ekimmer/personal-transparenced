/**
 * useUserSettings Hook
 * Manages user profile and preferences state with database integration
 */

import { useState, useEffect, useCallback } from 'react';
import { useUser } from '../contexts/UserContext';
import {
  getUserData,
  saveUserSettings,
  updateUserPassword,
  updateUserEmail
} from '../services/userService';

export const useUserSettings = () => {
  const { user } = useUser();
  const [profile, setProfile] = useState(null);
  const [preferences, setPreferences] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Load user data on mount
  useEffect(() => {
    const loadUserData = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const result = await getUserData(user.id);

      if (result.error) {
        console.error('Error loading user settings:', result.error);
        setError(result.error);
      } else {
        setProfile(result.profile);
        setPreferences(result.preferences);
      }

      setLoading(false);
    };

    loadUserData();
  }, [user?.id]);

  // Update profile field locally
  const updateProfileField = useCallback((field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  }, []);

  // Update preferences field locally
  const updatePreferencesField = useCallback((field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  }, []);

  // Save changes to database
  const saveChanges = useCallback(async (data) => {
    if (!user?.id) {
      setError('User not authenticated');
      return { success: false };
    }

    setSaving(true);
    setError(null);
    setSuccessMessage(null);

    const result = await saveUserSettings(user.id, data);

    if (result.error) {
      setError(result.error);
      setSaving(false);
      return { success: false, error: result.error };
    }

    // Update local state with saved data
    if (result.data.profile) {
      setProfile(prev => ({ ...prev, ...result.data.profile }));
    }
    if (result.data.preferences) {
      setPreferences(prev => ({ ...prev, ...result.data.preferences }));
    }

    setSuccessMessage('Settings saved successfully!');
    setSaving(false);

    // Clear success message after 3 seconds
    setTimeout(() => setSuccessMessage(null), 3000);

    return { success: true, data: result.data };
  }, [user?.id]);

  // Change password
  const changePassword = useCallback(async (newPassword) => {
    setSaving(true);
    setError(null);
    setSuccessMessage(null);

    const result = await updateUserPassword(newPassword);

    if (result.error) {
      setError(result.error);
      setSaving(false);
      return { success: false, error: result.error };
    }

    setSuccessMessage('Password updated successfully!');
    setSaving(false);

    setTimeout(() => setSuccessMessage(null), 3000);

    return { success: true };
  }, []);

  // Change email
  const changeEmail = useCallback(async (newEmail) => {
    setSaving(true);
    setError(null);
    setSuccessMessage(null);

    const result = await updateUserEmail(newEmail);

    if (result.error) {
      setError(result.error);
      setSaving(false);
      return { success: false, error: result.error };
    }

    setSuccessMessage('Email updated successfully! Please check your inbox to confirm.');
    setSaving(false);

    setTimeout(() => setSuccessMessage(null), 5000);

    return { success: true };
  }, []);

  // Clear messages
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccessMessage(null);
  }, []);

  return {
    // State
    profile,
    preferences,
    loading,
    saving,
    error,
    successMessage,
    
    // Actions
    updateProfileField,
    updatePreferencesField,
    saveChanges,
    changePassword,
    changeEmail,
    clearMessages,
    
    // Helpers
    isReady: !loading && profile !== null
  };
};

