import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'

export default function SignUpForm() {
  const { signup } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const [validPassword, setValidPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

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

  if (success) {
    return (
      <div className="font-sans min-h-screen select-none">
        <style>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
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
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden" 
           style={{ background: 'var(--theme-hero-background)' }}>
        
        <div className="relative z-10 w-full max-w-md px-6">
          <div className="p-10 rounded-xl shadow-xl" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>
                Create Account
              </h1>
              <p style={{ color: 'var(--theme-text-dark)' }}>
                Join TransparencEd and transform your tutoring business
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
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
                  <p className="text-sm" style={{ color: 'var(--theme-primary)' }}>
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
                  <p className="text-sm" style={{ color: 'var(--theme-primary)' }}>
                    Passwords do not match.
                  </p>
                )}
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
                disabled={!(passwordMatch && validPassword) || isLoading}
                className="w-full py-4 text-lg font-semibold rounded-lg transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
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

              {/* Sign In Link */}
              <div className="text-center pt-4">
                <p style={{ color: 'var(--theme-text-dark)' }}>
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
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}