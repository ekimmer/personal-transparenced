import React, { useMemo, useState } from 'react'
import { useUser } from '../../contexts/UserContext'
import { useUserSettings } from '../../hooks/useUserSettings'
import { useNavigate } from 'react-router-dom'
import {
  User,
  Bell,
  Shield,
  Settings,
  Save,
  CheckCircle,
  AlertCircle,
  Server,
  Users,
  Loader2,
  LogOut,
} from 'lucide-react'
import TwoFactorSettings from '../../components/TwoFactorSettings'
import { adminStyles } from '../../styles/adminStyles'

const INPUT_CLASS =
  'w-full rounded-lg border-2 border-main-grey-200 px-3 py-2 text-sm text-main-grey-400 focus:border-admin-300 focus:outline-none'

const TAB_BUTTON_BASE =
  'w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-colors cursor-pointer'

const TOGGLE_CLASS =
  "w-11 h-6 bg-main-grey-200 rounded-full relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform"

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
    isReady,
  } = useUserSettings()
  const { logout, group } = useUser()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('profile')
  const [localFormData, setLocalFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const tabs = useMemo(
    () => [
      { id: 'profile', label: 'Profile', icon: User },
      { id: 'system', label: 'System', icon: Server },
      { id: 'users', label: 'Users', icon: Users },
      { id: 'notifications', label: 'Notifications', icon: Bell },
      { id: 'security', label: 'Security', icon: Shield },
      { id: 'account', label: 'Account', icon: Settings },
    ],
    [],
  )

  const handleProfileChange = (field, value) => updateProfileField(field, value)
  const handlePreferenceChange = (field, value) => updatePreferencesField(field, value)
  const handleLocalChange = (field, value) => {
    setLocalFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSaveProfile = async () => {
    const result = await saveChanges({
      profile: {
        first_name: profile?.first_name || '',
        last_name: profile?.last_name || '',
        phone: profile?.phone || '',
        time_zone: profile?.time_zone || 'America/Chicago',
      },
    })
    if (!result.success) console.error('Failed to save profile:', result.error)
  }

  const handleSaveSystem = async () => {
    const result = await saveChanges({
      preferences: {
        maintenance_mode: Boolean(preferences?.maintenance_mode),
        auto_backup: Boolean(preferences?.auto_backup),
        session_timeout: Number(preferences?.session_timeout || 30),
        max_users: Number(preferences?.max_users || 1000),
      },
    })
    if (!result.success) console.error('Failed to save system settings:', result.error)
  }

  const handleSaveNotifications = async () => {
    const result = await saveChanges({
      preferences: {
        email_notifications: Boolean(preferences?.email_notifications),
        system_alerts: Boolean(preferences?.system_alerts),
        user_approvals: Boolean(preferences?.user_approvals),
        billing_alerts: Boolean(preferences?.billing_alerts),
        security_alerts: Boolean(preferences?.security_alerts),
      },
    })
    if (!result.success) console.error('Failed to save notification settings:', result.error)
  }

  const handleChangePassword = async () => {
    clearMessages()
    if (!localFormData.currentPassword || !localFormData.newPassword || !localFormData.confirmPassword) return
    if (localFormData.newPassword !== localFormData.confirmPassword) return
    if (localFormData.newPassword.length < 6) return

    const result = await changePassword(localFormData.newPassword)
    if (result.success) {
      setLocalFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
    }
  }

  if (loading) {
    return (
      <div className={`${adminStyles.pageContainer} flex items-center justify-center`}>
        <div className="text-center text-main-grey-400">
          <Loader2 className="mx-auto mb-3 h-8 w-8 animate-spin text-admin-400" />
          Loading settings...
        </div>
      </div>
    )
  }

  if (!isReady) {
    return (
      <div className={`${adminStyles.pageContainer} flex items-center justify-center`}>
        <div className="text-center text-main-grey-400">
          <AlertCircle className="mx-auto mb-3 h-8 w-8 text-[#A74731]" />
          Failed to load settings. Please refresh.
        </div>
      </div>
    )
  }

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <div className="mb-6 flex items-start justify-between gap-6">
          <div>
            <h1 className="text-xl font-semibold text-main-grey-400">ADMIN SETTINGS</h1>
            <p className="mt-1 text-sm text-main-grey-300">
              Update your profile (excluding email), system preferences, security, and account controls.
            </p>
          </div>
          {group === 'devops' ? (
            <button
              type="button"
              onClick={() => navigate('/devops/portal')}
              className="rounded-xl bg-admin-400 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Open DevOps Portal
            </button>
          ) : null}
        </div>

        {(error || successMessage) && (
          <div
            className={`mb-5 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm ${
              error
                ? 'border-[#A74731] bg-[#FFF1EE] text-[#A74731]'
                : 'border-[#7D8F4D] bg-[#F4F8EE] text-[#526630]'
            }`}
          >
            {error ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
            <span>{error || successMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="rounded-lg border-2 border-admin-100 bg-white p-3">
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`${TAB_BUTTON_BASE} ${
                        activeTab === tab.id
                          ? 'bg-[#E6E4F6] text-admin-400 font-medium'
                          : 'text-main-grey-300 hover:bg-[#F5F5FB]'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span className="text-sm">{tab.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-lg border-2 border-admin-100 bg-white p-6">
              {activeTab === 'profile' && (
                <div>
                  <h2 className="mb-5 text-lg font-semibold text-admin-300">PROFILE INFORMATION</h2>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">First Name</label>
                      <input
                        type="text"
                        value={profile?.first_name || ''}
                        onChange={(e) => handleProfileChange('first_name', e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Last Name</label>
                      <input
                        type="text"
                        value={profile?.last_name || ''}
                        onChange={(e) => handleProfileChange('last_name', e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Email</label>
                      <input type="email" value={profile?.email || ''} disabled className={`${INPUT_CLASS} bg-main-grey-100`} />
                      <p className="mt-1 text-xs text-main-grey-300">Email changes are handled in the auth flow.</p>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Phone</label>
                      <input
                        type="tel"
                        value={profile?.phone || ''}
                        onChange={(e) => handleProfileChange('phone', e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Timezone</label>
                      <select
                        value={profile?.time_zone || 'America/Chicago'}
                        onChange={(e) => handleProfileChange('time_zone', e.target.value)}
                        className={INPUT_CLASS}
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
                      type="button"
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-xl bg-admin-400 px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'system' && (
                <div>
                  <h2 className="mb-5 text-lg font-semibold text-admin-300">SYSTEM SETTINGS</h2>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        min={5}
                        value={preferences?.session_timeout || 30}
                        onChange={(e) => handlePreferenceChange('session_timeout', Number(e.target.value || 30))}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Max Users</label>
                      <input
                        type="number"
                        min={1}
                        value={preferences?.max_users || 1000}
                        onChange={(e) => handlePreferenceChange('max_users', Number(e.target.value || 1000))}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {[
                      { key: 'maintenance_mode', label: 'Maintenance Mode', description: 'Temporarily gate access while making updates.' },
                      { key: 'auto_backup', label: 'Auto Backup', description: 'Automatically run scheduled backups.' },
                    ].map((setting) => {
                      const checked = Boolean(preferences?.[setting.key])
                      return (
                        <div key={setting.key} className="flex items-center justify-between rounded-lg border-2 border-main-grey-200 p-4">
                          <div>
                            <p className="text-sm font-medium text-main-grey-400">{setting.label}</p>
                            <p className="text-xs text-main-grey-300">{setting.description}</p>
                          </div>
                          <label className="relative inline-flex cursor-pointer items-center">
                            <input
                              type="checkbox"
                              className="peer sr-only"
                              checked={checked}
                              onChange={(e) => handlePreferenceChange(setting.key, e.target.checked)}
                            />
                            <div className={`${TOGGLE_CLASS} peer-checked:bg-admin-400 peer-checked:after:translate-x-full`} />
                          </label>
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleSaveSystem}
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-xl bg-admin-400 px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {saving ? 'Saving...' : 'Save System Settings'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'users' && (
                <div>
                  <h2 className="mb-4 text-lg font-semibold text-admin-300">USER MANAGEMENT</h2>
                  <p className="mb-5 text-sm text-main-grey-300">
                    Manage people, approvals, and role operations using the admin tools.
                  </p>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <button
                      type="button"
                      onClick={() => navigate('/admin/people')}
                      className="rounded-lg border-2 border-admin-100 bg-[#F5F5FB] px-4 py-3 text-left text-sm font-medium text-admin-400 hover:opacity-90"
                    >
                      Open People
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/approvals')}
                      className="rounded-lg border-2 border-admin-100 bg-[#F5F5FB] px-4 py-3 text-left text-sm font-medium text-admin-400 hover:opacity-90"
                    >
                      Open Approvals
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/admin/devops-portal')}
                      className="rounded-lg border-2 border-admin-100 bg-[#F5F5FB] px-4 py-3 text-left text-sm font-medium text-admin-400 hover:opacity-90"
                    >
                      Open Invite Portal
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="mb-5 text-lg font-semibold text-admin-300">NOTIFICATION SETTINGS</h2>
                  <div className="space-y-3">
                    {[
                      { key: 'email_notifications', label: 'Email Notifications', description: 'General account updates and reminders.' },
                      { key: 'system_alerts', label: 'System Alerts', description: 'Critical system status updates.' },
                      { key: 'user_approvals', label: 'User Approvals', description: 'New registration and approval notifications.' },
                      { key: 'billing_alerts', label: 'Billing Alerts', description: 'Billing activity and payout alerts.' },
                      { key: 'security_alerts', label: 'Security Alerts', description: 'Security-sensitive account events.' },
                    ].map((notification) => {
                      const checked = Boolean(preferences?.[notification.key])
                      return (
                        <div key={notification.key} className="flex items-center justify-between rounded-lg border-2 border-main-grey-200 p-4">
                          <div>
                            <p className="text-sm font-medium text-main-grey-400">{notification.label}</p>
                            <p className="text-xs text-main-grey-300">{notification.description}</p>
                          </div>
                          <label className="relative inline-flex cursor-pointer items-center">
                            <input
                              type="checkbox"
                              className="peer sr-only"
                              checked={checked}
                              onChange={(e) => handlePreferenceChange(notification.key, e.target.checked)}
                            />
                            <div className={`${TOGGLE_CLASS} peer-checked:bg-admin-400 peer-checked:after:translate-x-full`} />
                          </label>
                        </div>
                      )
                    })}
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={handleSaveNotifications}
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-xl bg-admin-400 px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {saving ? 'Saving...' : 'Save Notifications'}
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="mb-4 text-lg font-semibold text-admin-300">SECURITY & PRIVACY</h2>
                  <TwoFactorSettings />
                </div>
              )}

              {activeTab === 'account' && (
                <div>
                  <h2 className="mb-5 text-lg font-semibold text-admin-300">ACCOUNT</h2>
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Current Password</label>
                      <input
                        type="password"
                        value={localFormData.currentPassword}
                        onChange={(e) => handleLocalChange('currentPassword', e.target.value)}
                        className={INPUT_CLASS}
                        placeholder="Enter current password"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">New Password</label>
                      <input
                        type="password"
                        value={localFormData.newPassword}
                        onChange={(e) => handleLocalChange('newPassword', e.target.value)}
                        className={INPUT_CLASS}
                        placeholder="Enter new password"
                      />
                      <p className="mt-1 text-xs text-main-grey-300">Must be at least 6 characters.</p>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-main-grey-300">Confirm New Password</label>
                      <input
                        type="password"
                        value={localFormData.confirmPassword}
                        onChange={(e) => handleLocalChange('confirmPassword', e.target.value)}
                        className={INPUT_CLASS}
                        placeholder="Confirm new password"
                      />
                      {localFormData.newPassword &&
                        localFormData.confirmPassword &&
                        localFormData.newPassword !== localFormData.confirmPassword && (
                          <p className="mt-1 text-xs text-[#A74731]">Passwords must match.</p>
                        )}
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleChangePassword}
                      disabled={
                        saving ||
                        !localFormData.newPassword ||
                        !localFormData.confirmPassword ||
                        localFormData.newPassword !== localFormData.confirmPassword
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-admin-400 px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                      {saving ? 'Updating...' : 'Update Password'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await logout()
                        navigate('/login')
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#A74731] bg-white px-4 py-2 text-sm font-medium text-[#A74731] hover:opacity-90"
                    >
                      <LogOut className="h-4 w-4" />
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
  )
}

export default AdminSettings
