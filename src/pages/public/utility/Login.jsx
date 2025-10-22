import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../../contexts/UserContext'
// import TwoFactorVerification from '../../../components/TwoFactorVerification'
// import { check2FAStatus } from '../../../services/twoFactorService'

const Login = () => {
  const { login, role: authRole } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const { role: userRole } = useUser()
  const navigate = useNavigate()
  
  // 2FA state
  const [show2FA, setShow2FA] = useState(false)
  const [tempUserId, setTempUserId] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      console.log('Logging in...')
      const loginData = await login({ email, password })
      
      // Check if user has 2FA enabled
      const twoFactorStatus = {} //await check2FAStatus(loginData.user.id)
      
      if (twoFactorStatus.enabled && twoFactorStatus.verified) {
        // User has 2FA enabled - show verification screen
        // Temporarily sign out until 2FA is verified
        setTempUserId(loginData.user.id)
        setShow2FA(true)
        setIsLoading(false)
        return
      }
      
      // No 2FA or not verified yet - proceed to dashboard
      console.log(userRole, authRole)
      
      // Check if user needs to set up 2FA
      if (twoFactorStatus.requireSetup && !twoFactorStatus.verified) {
        navigate('/setup-2fa')
      } else {
        navigate(userRole === 'unsigned' ? '/' : `/${userRole}/dashboard`)
      }
    } catch (err) {
      // Check if it's a pending approval error
      if (err.message.includes('pending approval')) {
        setError('Your account is pending approval. Please wait for an administrator to approve your account before logging in.')
      } else {
        setError(err.message)
      }
      setIsLoading(false)
    }
  }
  
  const handle2FAVerified = () => {
    // 2FA verified - proceed to dashboard
    console.log('2FA verified, navigating to dashboard')
    navigate(userRole === 'unsigned' ? '/' : `/${userRole}/dashboard`)
  }
  
  const handle2FACancel = () => {
    // Cancel 2FA verification - return to login
    setShow2FA(false)
    setTempUserId(null)
    setEmail('')
    setPassword('')
    setError(null)
  }
  
  // Show 2FA verification screen if needed
  // if (show2FA && tempUserId) {
  //   return (
  //     <TwoFactorVerification
  //       userId={tempUserId}
  //       userEmail={email}
  //       onVerified={handle2FAVerified}
  //       onCancel={handle2FACancel}
  //     />
  //   )
  // }

  return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-md px-6">
          <div className="p-10 rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>
                Welcome Back
              </h1>
              <p style={{ color: 'var(--theme-text-dark)' }}>
                Sign in to your TransparencEd account
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  style={{ 
                    borderColor: 'var(--theme-border)', 
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'var(--theme-surface)',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  style={{ 
                    borderColor: 'var(--theme-border)', 
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'var(--theme-surface)',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  Forgot password?
                </Link>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--theme-primary)' }}>{error}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 text-lg font-semibold rounded-lg transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <p style={{ color: 'var(--theme-text-dark)' }}>
                  Don't have an account?{' '}
                  <Link
                    to="/signup"
                    className="font-semibold transition-colors duration-200"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    Create one now
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login