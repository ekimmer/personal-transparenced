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
    <div className="min-h-screen bg-gray-50 py-12">
      <TwoFactorEnrollment
        onComplete={handleComplete}
        onCancel={handleCancel}
        isRequired={true}
      />
    </div>
  )
}

export default Setup2FA

