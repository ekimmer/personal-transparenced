import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'

export default function SignUpForm() {
  const { signup, signInWithGoogle } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const [validPassword, setValidPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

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

  const changePassword = (type) => (e) => {
    const value = e.target.value;

    if (type === "password") {
      setPassword(value);
      setValidPassword(isPasswordValid(value));
    }

    if (type === "confirm") {
      setConfirmPassword(value);
    }

    setPasswordMatch(
      type === "password"
        ? value === confirmPassword
        : password === value
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    if (password !== confirmPassword) {
      setError("Passwords don't match.")
      setIsLoading(false)
      return
    }

    try {
      await signup({ fullName, email, password })
      setSuccess(true)
      setFullName('')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError(null)
    setGoogleLoading(true)
    try {
      await signInWithGoogle()
    } catch (err) {
      setError(err.message)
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
            <div className="p-10 text-center rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>
                Check Your Email
              </h2>
              <p className="mb-8 text-lg" style={{ color: 'var(--theme-text-dark)' }}>
                We've sent a confirmation link to <strong style={{ color: 'var(--theme-text-dark)' }}>{email}</strong>.
                Please verify your email before signing in.
              </p>
              
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-lg transition hover:opacity-90"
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
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-12" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-7xl px-6">
          {/* Header */}

          {/* Error Message (shown at top for both forms) */}
          {error && (
            <div className="mb-8 rounded-lg p-4 max-w-2xl mx-auto" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <p className="text-sm font-medium text-center" style={{ color: 'var(--theme-primary)' }}>{error}</p>
            </div>
          )}

          {/* Two Cards Layout with Divider */}
          <div className="relative grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Vertical Divider Line */}
            <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 h-3/4 w-px" 
                 style={{ background: 'linear-gradient(to bottom, transparent, var(--theme-border) 10%, var(--theme-border) 90%, transparent)' }}>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center shadow-lg" 
                   style={{ backgroundColor: 'var(--theme-surface)', border: '2px solid var(--theme-border)' }}>
                <span className="text-xs font-semibold" style={{ color: 'var(--theme-primary)' }}>OR</span>
              </div>
            </div>

            {/* Left Card: Traditional Sign Up */}
            <div className="w-full">
              <div className="rounded-xl p-8 h-full shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
                <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--theme-primary)' }}>
                  Sign up with email
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Full Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="fullName" className="block text-sm font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
                      style={{ 
                        borderColor: 'var(--theme-border)', 
                        color: 'var(--theme-text-dark)',
                        backgroundColor: 'var(--theme-surface)',
                        focusRingColor: 'var(--theme-primary)'
                      }}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium" style={{ color: 'var(--theme-text-dark)' }}>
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
                      className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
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
                      value={password}
                      onChange={changePassword('password')}
                      placeholder="Create a strong password"
                      required
                      autoComplete="new-password"
                      className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
                      style={{ 
                        borderColor: 'var(--theme-border)', 
                        color: 'var(--theme-text-dark)',
                        backgroundColor: 'var(--theme-surface)',
                        focusRingColor: 'var(--theme-primary)'
                      }}
                    />
                    {!validPassword && password && (
                      <p className="text-xs" style={{ color: 'var(--theme-primary)' }}>
                        Password must be at least 8 characters and include uppercase, lowercase, number, and special character.
                      </p>
                    )}
                  </div>

                  {/* Confirm Password Input */}
                  <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="block text-sm font-medium" style={{ color: 'var(--theme-text-dark)' }}>
                      Confirm Password
                    </label>
                    <input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={changePassword('confirm')}
                      placeholder="Confirm your password"
                      required
                      autoComplete="new-password"
                      className="w-full p-3 rounded-lg border transition focus:outline-none focus:ring-2"
                      style={{ 
                        borderColor: 'var(--theme-border)', 
                        color: 'var(--theme-text-dark)',
                        backgroundColor: 'var(--theme-surface)',
                        focusRingColor: 'var(--theme-primary)'
                      }}
                    />
                    {!passwordMatch && confirmPassword && (
                      <p className="text-xs" style={{ color: 'var(--theme-primary)' }}>
                        Passwords do not match.
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!(passwordMatch && validPassword) || isLoading}
                    className="w-full py-3 text-base font-semibold rounded-lg transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Creating Account...
                      </span>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Mobile Divider */}
            <div className="md:hidden flex items-center my-4">
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--theme-border)' }}></div>
              <span className="px-4 text-sm font-semibold" style={{ color: 'var(--theme-primary)' }}>OR</span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--theme-border)' }}></div>
            </div>

            {/* Right Card: Google Sign Up */}
            <div className="w-full">
              <div className="rounded-xl p-8 h-full flex flex-col justify-center shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
                <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--theme-primary)' }}>
                  Quick sign up
                </h2>
                
                <div className="space-y-6">
                  <button
                    onClick={handleGoogleSignIn}
                    disabled={googleLoading}
                    className="w-full flex items-center justify-center gap-3 py-4 px-6 text-base font-semibold rounded-lg border-2 transition hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ 
                      borderColor: 'var(--theme-primary)',
                      backgroundColor: 'white',
                      color: 'var(--theme-text-dark)'
                    }}
                  >
                    {googleLoading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Connecting...
                      </>
                    ) : (
                      <>
                        <svg className="w-6 h-6" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        Continue with Google
                      </>
                    )}
                  </button>

                  <div className="space-y-4 mt-8">
                    <div className="flex items-start gap-3 p-4 rounded-lg" style={{ backgroundColor: 'var(--theme-section-background)', border: '1px solid var(--theme-border)' }}>
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'var(--theme-primary)' }}>
                          Quick & Easy
                        </p>
                        <p className="text-xs mt-1" style={{ color: 'var(--theme-text-dark)' }}>
                          Sign up in seconds with your Google account
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-4 rounded-lg" style={{ backgroundColor: 'var(--theme-section-background)', border: '1px solid var(--theme-border)' }}>
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'var(--theme-primary)' }}>
                          Secure
                        </p>
                        <p className="text-xs mt-1" style={{ color: 'var(--theme-text-dark)' }}>
                          Protected by Google's security
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-8">
                    <p className="text-xs" style={{ color: 'var(--theme-text-dark)', opacity: 0.6 }}>
                      By signing up, you agree to our Terms of Service and Privacy Policy
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t" style={{ borderColor: 'var(--theme-border)' }}>
                    <p className="text-center text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        className="font-semibold transition-colors duration-200"
                        style={{ color: 'var(--theme-primary)' }}
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}