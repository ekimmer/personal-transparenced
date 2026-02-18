import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSearchParams } from 'react-router-dom'
import { useUser } from '../../../contexts/UserContext'
import Notification from '../../../components/Notification'

export default function SignUpForm() {
  const { signup, signInWithGoogle } = useUser()
  const [searchParams] = useSearchParams()
  const prefillEmail = searchParams.get('email') || ''
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState(prefillEmail)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  // Notification state
  const [showNotification, setShowNotification] = useState(false)
  const [notificationType, setNotificationType] = useState('success')
  const [notificationTitle, setNotificationTitle] = useState('')
  const [notificationMessage, setNotificationMessage] = useState('')

  const handleCloseNotification = () => {
    setShowNotification(false)
  }

  const isPasswordValid = (pwd) => {
    const minLength = /.{8,}/;
    const hasUpper = /[A-Z]/;
    const hasLower = /[a-z]/;
    const hasNumber = /[0-9]/;
    const hasSpecial = /[^A-Za-z0-9]/;

    return (
      minLength.test(pwd) &&
      hasUpper.test(pwd) &&
      hasLower.test(pwd) &&
      hasNumber.test(pwd) &&
      hasSpecial.test(pwd)
    );
  };


  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess(false)
    setIsLoading(true)

    // Simulate API delay for testing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Validation checks
    if (!fullName.trim()) {
      setNotificationType('error')
      setNotificationTitle('Validation Error')
      setNotificationMessage('Please enter your full name.')
      setShowNotification(true)
      setIsLoading(false)
      return
    }

    if (!email.trim()) {
      setNotificationType('error')
      setNotificationTitle('Validation Error')
      setNotificationMessage('Please enter your email address.')
      setShowNotification(true)
      setIsLoading(false)
      return
    }

    if (!isPasswordValid(password)) {
      setNotificationType('error')
      setNotificationTitle('Password Requirements')
      setNotificationMessage('Password must be at least 8 characters and include uppercase, lowercase, number, and special character.')
      setShowNotification(true)
      setIsLoading(false)
      return
    }

    if (password !== confirmPassword) {
      setNotificationType('error')
      setNotificationTitle('Password Mismatch')
      setNotificationMessage('Passwords do not match.')
      setShowNotification(true)
      setIsLoading(false)
      return
    }

    // For testing - simulate success
    try {
      await signup({ fullName, email, password }) // Commented out for testing
      setNotificationType('success')
      setNotificationTitle('Account Created!')
      setNotificationMessage('Your account has been created successfully.')
      setShowNotification(true)
      setSuccess(true)
      setFullName('')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setNotificationType('error')
      setNotificationTitle('Signup Failed')
      setNotificationMessage(err.message || 'An error occurred during signup.')
      setShowNotification(true)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true)
    try {
      await signInWithGoogle()
    } catch (err) {
      setNotificationType('error')
      setNotificationTitle('Google Sign-in Failed')
      setNotificationMessage(err.message || 'An error occurred during Google sign-in.')
      setShowNotification(true)
      setGoogleLoading(false)
    }
  }

  if (success) {
    return (
      <div className="font-sans min-h-screen select-none">
        <style>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
          style={{ background: 'var(--theme-hero-background)' }}>

          <div className="relative z-10 w-full max-w-lg px-6">
            <div className="p-8 text-center rounded-xl shadow-xl" style={{ backgroundColor: 'white', border: '1px solid var(--theme-border)' }}>
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'var(--theme-section-background)' }}>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--theme-primary)' }}>
                Check Your Email
              </h2>
              <p className="mb-6 text-base" style={{ color: 'var(--theme-text-dark)' }}>
                We've sent a confirmation link to <strong style={{ color: 'var(--theme-text-dark)' }}>{email}</strong>.
                Please verify your email before signing in.
              </p>

              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-lg transition hover:opacity-90"
                style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
              >
                Go to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="font-sans min-h-screen select-none">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="min-h-screen flex">
        {/* Left Side - Signup Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6" style={{ backgroundColor: 'white' }}>
          <div className="w-full max-w-lg">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center">
                <Link to="/" className="cursor-pointer">
                  <img src="/logoheader.jpg" alt="TransparencEd" className="align-left h-25 w-auto hover:opacity-80 transition-opacity duration-200" />
                </Link>
              </div>
            </div>


            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name Input */}
              <div className="space-y-1">
                <label htmlFor="fullName" className="block text-xs font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full p-2 text-sm rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'white',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
              </div>

              {/* Email Input */}
              <div className="space-y-1">
                <label htmlFor="email" className="block text-xs font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                  className="w-full p-2 text-sm rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'white',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label htmlFor="password" className="block text-xs font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a strong password"
                  required
                  autoComplete="new-password"
                  className="w-full p-2 text-sm rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'white',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
              </div>

              {/* Confirm Password Input */}
              <div className="space-y-1">
                <label htmlFor="confirmPassword" className="block text-xs font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full p-2 text-sm rounded-lg border transition focus:outline-none focus:ring-2"
                  style={{
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-text-dark)',
                    backgroundColor: 'white',
                    focusRingColor: 'var(--theme-primary)'
                  }}
                />
                {password && confirmPassword && password !== confirmPassword && (
                  <p className="text-xs" style={{ color: 'var(--theme-text-dark)', opacity: 0.9 }}>Passwords must match</p>
                )}
              </div>

              <p className="text-xs" style={{ color: 'var(--theme-primary)' }}>
                Password must be at least 8 characters and include uppercase, lowercase, number, and special character.
              </p>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || (!password || !confirmPassword || !email || !fullName)}
                className="w-full py-3 text-sm font-semibold rounded-lg transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing up...
                  </span>
                ) : (
                  'Create Account'
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center my-4">
                <div className="flex-1 h-px" style={{ backgroundColor: 'var(--theme-border)' }}></div>
                <span className="px-3 text-xs font-semibold" style={{ color: 'var(--theme-text-dark)' }}>OR</span>
                <div className="flex-1 h-px" style={{ backgroundColor: 'var(--theme-border)' }}></div>
              </div>

              {/* Google Sign In */}
              <button
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-lg border-2 transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  borderColor: 'var(--theme-border)',
                  backgroundColor: 'white',
                  color: 'var(--theme-text-dark)'
                }}
              >
                {googleLoading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Connecting...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                  </>
                )}
              </button>

              {/* Sign In Link */}
              <div className="text-center pt-3">
                <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-sm font-semibold transition-colors duration-200"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    Sign in here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - Features Advertisement */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-6 relative overflow-hidden"
          style={{ background: 'var(--theme-hero-background)' }}>
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full" style={{ backgroundColor: 'var(--theme-primary)' }}></div>
            <div className="absolute top-40 right-20 w-24 h-24 rounded-full" style={{ backgroundColor: 'var(--theme-primary)' }}></div>
            <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full" style={{ backgroundColor: 'var(--theme-primary)' }}></div>
            <div className="absolute bottom-40 right-10 w-28 h-28 rounded-full" style={{ backgroundColor: 'var(--theme-primary)' }}></div>
          </div>

          <div className="relative z-10 w-full max-w-lg">
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--theme-text-primary)' }}>
              Transform Your Tutoring Business
            </h2>
            <p className="text-lg mb-6" style={{ color: 'var(--theme-text-primary)' }}>
              Join thousands of tutors who are building trust, scaling their practice, and creating transparent learning experiences.
            </p>

            <div className="space-y-4">
              {/* Feature 1 */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--theme-primary)', opacity: 0.1 }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--theme-text-primary)' }}>
                    Session Recording & Summaries
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>
                    Automatically record sessions and generate AI-powered summaries for parents and students.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--theme-primary)', opacity: 0.1 }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--theme-text-primary)' }}>
                    Progress Tracking
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>
                    Monitor student progress with detailed analytics and performance insights.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--theme-primary)', opacity: 0.1 }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--theme-text-primary)' }}>
                    Secure & FERPA Compliant
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>
                    Bank-level security with FERPA compliance to protect student privacy.
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--theme-primary)', opacity: 0.1 }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-semibold mb-1" style={{ color: 'var(--theme-text-primary)' }}>
                    Multi-Role Support
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>
                    Perfect for tutors, parents, students, and tutoring companies.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--theme-text-primary)' }}>10K+</div>
                <div className="text-xs" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--theme-text-primary)' }}>50K+</div>
                <div className="text-xs" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>Sessions Recorded</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1" style={{ color: 'var(--theme-text-primary)' }}>99.9%</div>
                <div className="text-xs" style={{ color: 'var(--theme-text-primary)', opacity: 0.8 }}>Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Component */}
      <Notification
        show={showNotification}
        type={notificationType}
        title={notificationTitle}
        message={notificationMessage}
        position="top-left"
        duration={5000}
        onClose={handleCloseNotification}
      />
    </div>
  )
}