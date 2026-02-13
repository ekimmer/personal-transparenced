import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { useUserSettings } from '../../hooks/useUserSettings';
import { useNavigate } from 'react-router-dom';
import { User, Bell, Shield, Settings, Save, CheckCircle, AlertCircle, Server, Users, Loader2, LogOut } from 'lucide-react';
import TwoFactorSettings from '../../components/TwoFactorSettings';
import { adminStyles } from '../../styles/adminStyles';

const AdminSettings = () => {
  const {
    profile,
    preferences,
    loading,
    saving,
    error,
    successMessage,
    updateProfileField,
    updatePreferencesField,
    saveChanges,
    changePassword,
    clearMessages,
    isReady
  } = useUserSettings();
  const { logout, group } = useUser();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [localFormData, setLocalFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Initialize form data when profile/preferences load
  useEffect(() => {
    if (profile && preferences) {
      // Profile and preferences are already managed by the hook
      // We only need local state for password fields
    }
  }, [profile, preferences]);

  const handleProfileChange = (field, value) => {
    updateProfileField(field, value);
  };

  const handlePreferenceChange = (field, value) => {
    updatePreferencesField(field, value);
  };

  const handleLocalChange = (field, value) => {
    setLocalFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = async () => {
    const result = await saveChanges({
      profile: {
        first_name: profile.first_name,
        last_name: profile.last_name,
        email: profile.email,
        phone: profile.phone,
        time_zone: profile.time_zone
      }
    });

    if (!result.success) {
      console.error('Failed to save profile:', result.error);
    }
  };

  const handleSaveSystem = async () => {
    const result = await saveChanges({
      preferences: {
        maintenance_mode: preferences.maintenance_mode,
        auto_backup: preferences.auto_backup,
        session_timeout: preferences.session_timeout,
        max_users: preferences.max_users
      }
    });

    if (!result.success) {
      console.error('Failed to save system settings:', result.error);
    }
  };

  const handleSaveNotifications = async () => {
    const result = await saveChanges({
      preferences: {
        email_notifications: preferences.email_notifications,
        system_alerts: preferences.system_alerts,
        user_approvals: preferences.user_approvals,
        billing_alerts: preferences.billing_alerts,
        security_alerts: preferences.security_alerts
      }
    });

    if (!result.success) {
      console.error('Failed to save notification settings:', result.error);
    }
  };

  const handleChangePassword = async () => {
    clearMessages();

    // Validation
    if (!localFormData.currentPassword || !localFormData.newPassword || !localFormData.confirmPassword) {
      console.log('❌ Password validation failed: missing fields');
      return;
    }

    if (localFormData.newPassword !== localFormData.confirmPassword) {
      console.log('❌ Password validation failed: passwords do not match');
      return;
    }

    if (localFormData.newPassword.length < 6) {
      console.log('❌ Password validation failed: too short');
      return;
    }

    console.log('🔐 Attempting to change password...');
    const result = await changePassword(localFormData.newPassword);
    console.log('🔐 Password change result:', result);

    if (result.success) {
      console.log('✅ Password changed successfully, clearing form');
      setLocalFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } else {
      console.error('❌ Password change failed:', result.error);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'system', label: 'System', icon: Server },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'account', label: 'Account', icon: Settings }
  ];

  if (loading) {
    return (
      <div className={`${adminStyles.pageContainer} flex items-center justify-center`}>
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  if (!isReady) {
    return (
      <div className={`${adminStyles.pageContainer} flex items-center justify-center`}>
        <div className="text-center">
          <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-4" />
          <p className="text-gray-600">Failed to load settings. Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Settings</h1>
          <p className="text-gray-600">Manage system configuration and admin preferences</p>
          {group === 'devops' ? (
            <button
              type="button"
              onClick={() => navigate('/devops/portal')}
              className="mt-4 rounded-md bg-gray-900 px-4 py-2 text-sm text-white hover:bg-black"
            >
              Open DevOps Portal
            </button>
          ) : null}
        </div>

        {(error || successMessage) && (
          <div className={`mb-6 p-4 rounded-lg flex items-center ${
            error ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'
          }`}>
            {error ? (
              <AlertCircle className="h-5 w-5 mr-2" />
            ) : (
              <CheckCircle className="h-5 w-5 mr-2" />
            )}
            {error || successMessage}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow">
              <nav className="p-4">
                <ul className="space-y-2">
                  {tabs.map(tab => (
                    <li key={tab.id}>
                      <button
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center px-3 py-2 text-left rounded-md transition-colors ${
                          activeTab === tab.id
                            ? 'bg-blue-100 text-blue-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <tab.icon className="h-5 w-5 mr-3" />
                        {tab.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                {activeTab === 'profile' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Admin Profile</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          value={profile?.first_name || ''}
                          onChange={(e) => handleProfileChange('first_name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          value={profile?.last_name || ''}
                          onChange={(e) => handleProfileChange('last_name', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          value={profile?.email || ''}
                          onChange={(e) => handleProfileChange('email', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          disabled
                        />
                        <p className="text-xs text-gray-500 mt-1">Email changes require verification</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          value={profile?.phone || ''}
                          onChange={(e) => handleProfileChange('phone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                        <select
                          value={profile?.time_zone || 'America/Chicago'}
                          onChange={(e) => handleProfileChange('time_zone', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="America/Chicago">Central Time</option>
                          <option value="America/New_York">Eastern Time</option>
                          <option value="America/Denver">Mountain Time</option>
                          <option value="America/Los_Angeles">Pacific Time</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-6">
                      <button
                        onClick={handleSaveProfile}
                        disabled={saving}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {saving ? 'Saving...' : 'Save Profile'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'system' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">System Configuration</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                          <input
                            type="number"
                            value={preferences?.session_timeout || 30}
                            onChange={(e) => handlePreferenceChange('session_timeout', parseInt(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Max Users</label>
                          <input
                            type="number"
                            value={preferences?.max_users || 1000}
                            onChange={(e) => handlePreferenceChange('max_users', parseInt(e.target.value))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        {[
                          { key: 'maintenance_mode', label: 'Maintenance Mode', description: 'Put the system in maintenance mode' },
                          { key: 'auto_backup', label: 'Auto Backup', description: 'Automatically backup system data daily' }
                        ].map(setting => (
                          <div key={setting.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                              <h3 className="font-medium text-gray-900">{setting.label}</h3>
                              <p className="text-sm text-gray-600">{setting.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={preferences?.[setting.key] || false}
                                onChange={(e) => handlePreferenceChange(setting.key, e.target.checked)}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6">
                      <button
                        onClick={handleSaveSystem}
                        disabled={saving}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {saving ? 'Saving...' : 'Save System Settings'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Admin Notifications</h2>
                    <div className="space-y-4">
                      {[
                        { key: 'email_notifications', label: 'Email Notifications', description: 'Receive general email updates' },
                        { key: 'system_alerts', label: 'System Alerts', description: 'Critical system notifications' },
                        { key: 'user_approvals', label: 'User Approvals', description: 'New user registration alerts' },
                        { key: 'billing_alerts', label: 'Billing Alerts', description: 'Payment and billing notifications' },
                        { key: 'security_alerts', label: 'Security Alerts', description: 'Security-related notifications' }
                      ].map(notification => (
                        <div key={notification.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h3 className="font-medium text-gray-900">{notification.label}</h3>
                            <p className="text-sm text-gray-600">{notification.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={preferences?.[notification.key] || false}
                              onChange={(e) => handlePreferenceChange(notification.key, e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6">
                      <button
                        onClick={handleSaveNotifications}
                        disabled={saving}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {saving ? 'Saving...' : 'Save Notifications'}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'users' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">User Management</h2>
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">User management features coming soon</p>
                    </div>
                  </div>
                )}

                {activeTab === 'security' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Security Settings</h2>
                    <TwoFactorSettings />
                  </div>
                )}

                {activeTab === 'account' && (
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Account Security</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                        <input
                          type="password"
                          value={localFormData.currentPassword}
                          onChange={(e) => handleLocalChange('currentPassword', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter current password"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                        <input
                          type="password"
                          value={localFormData.newPassword}
                          onChange={(e) => handleLocalChange('newPassword', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter new password"
                        />
                        <p className="text-xs text-gray-500 mt-1">Must be at least 6 characters</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                        <input
                          type="password"
                          value={localFormData.confirmPassword}
                          onChange={(e) => handleLocalChange('confirmPassword', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Confirm new password"
                        />
                      </div>
                      {localFormData.newPassword && localFormData.confirmPassword && localFormData.newPassword !== localFormData.confirmPassword && (
                        <p className="text-xs text-red-600">Passwords must match</p>
                      )}
                    </div>
                    <div className="mt-6">
                      <button
                        onClick={handleChangePassword}
                        disabled={saving || !localFormData.newPassword || !localFormData.confirmPassword || localFormData.newPassword !== localFormData.confirmPassword}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center"
                      >
                        {saving ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="h-4 w-4 mr-2" />
                        )}
                        {saving ? 'Updating...' : 'Update Password'}
                      </button>
                    </div>

                    {/* Sign Out Section */}
                    <div className="mt-8 pt-8 border-t border-gray-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Sign Out</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Sign out of your account on this device.
                      </p>
                      <button
                        type="button"
                        onClick={async (e) => {
                          e.preventDefault();
                          console.log('Sign out button clicked');
                          try {
                            console.log('Calling logout...');
                            await logout();
                            console.log('Logout successful, navigating to login...');
                            navigate('/login');
                          } catch (error) {
                            console.error('Logout error:', error);
                            alert('Failed to sign out. Please try again.');
                          }
                        }}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center cursor-pointer"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
