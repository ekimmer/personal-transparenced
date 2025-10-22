/**
 * 2FA Setup Page
 * Shown to users who are required to set up 2FA on first login
 */

import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'
import { useUser } from '../../../contexts/UserContext'
import TwoFactorEnrollment from '../../../components/TwoFactorEnrollment'

const Setup2FA = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { role } = useUser()

  const handleComplete = () => {
    // Navigate to appropriate dashboard after setup
    navigate(role === 'unsigned' ? '/' : `/${role}/dashboard`)
  }

  const handleCancel = async () => {
    // User cancelled 2FA setup - log them out
    await logout()
    navigate('/login')
  }

  if (!user) {
    // Not logged in - redirect to login
    navigate('/login')
    return null
  }

  return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-4xl px-6">
          <div className="p-10 rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              
              <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>
                Secure Your Account
              </h1>
              <p className="text-lg" style={{ color: 'var(--theme-text-dark)' }}>
                Set up two-factor authentication to protect your account and student data
              </p>
            </div>

            <TwoFactorEnrollment
              onComplete={handleComplete}
              onCancel={handleCancel}
              isRequired={true}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Setup2FA


