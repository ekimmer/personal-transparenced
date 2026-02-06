import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleReset = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!email) {
      setError('Please enter your email address.')
      return
    }

    setLoading(true)

    try {
      // Replace this with your actual password reset logic/API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess('If an account with that email exists, a reset link has been sent.')
      setEmail('')
    } catch (err) {
      setError('Failed to send reset link. Please try again later.')
    } finally {
      setLoading(false)
    }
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
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1721 9z" />
                </svg>
              </div>
              
              <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>
                Reset Password
              </h1>
              <p className="text-lg" style={{ color: 'var(--theme-text-dark)' }}>
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            <form onSubmit={handleReset} className="space-y-6">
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
                  placeholder="Enter your email address"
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

              {/* Error Message */}
              {error && (
                <div className="rounded-lg p-4" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--theme-primary)' }}>{error}</p>
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="rounded-lg p-4" style={{ backgroundColor: 'var(--theme-section-background)', border: '1px solid var(--theme-border)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--theme-primary)' }}>{success}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-lg font-semibold rounded-lg transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Reset Link...
                  </span>
                ) : (
                  'Send Reset Link'
                )}
              </button>

              {/* Back to Login */}
              <div className="text-center pt-4">
                <Link
                  to="/login"
                  className="font-semibold transition-colors duration-200 flex items-center justify-center"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}