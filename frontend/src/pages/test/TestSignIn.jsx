import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CognitoUser, AuthenticationDetails } from 'amazon-cognito-identity-js'
import UserPool from '../../services/UserPool.js'
import { TempUser } from '../../services/UserPool.js'
import { isDevelopment } from '../../services/DevService.js'

/** Detect dev vs prod (matches UserPool) */
function useEnvironment() {
  return isDevelopment() ? 'dev' : 'prod'
}

/**
 * Get current Cognito user from UserPool session (if any). Returns { email } or null.
 */
function getSessionUser() {
  return new Promise((resolve) => {
    const cognitoUser = UserPool.getCurrentUser()
    if (!cognitoUser) {
      resolve(null)
      return
    }
    cognitoUser.getSession((err, session) => {
      if (err || !session?.isValid?.()) {
        resolve(null)
        return
      }
      const email = cognitoUser.getUsername()
      resolve({ email })
    })
  })
}

/**
 * Test sign-in page. Uses UserPool (direct Cognito) with email/password form.
 * Same pool as TestSignUp; session is stored by amazon-cognito-identity-js.
 */
export default function TestSignIn() {
  const environment = useEnvironment()
  const [email, setEmail] = useState(TempUser.email)
  const [password, setPassword] = useState(TempUser.password)
  const [sessionUser, setSessionUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [checkingSession, setCheckingSession] = useState(true)
  const [error, setError] = useState(null)

  // On mount, check for existing session (e.g. after sign-up or previous sign-in)
  useEffect(() => {
    getSessionUser()
      .then(setSessionUser)
      .catch(() => setSessionUser(null))
      .finally(() => setCheckingSession(false))
  }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    // Use lowercase to match sign-up (we store email as lowercase in Cognito).
    const username = email.trim().toLowerCase()
    const cognitoUser = new CognitoUser({
      Username: username,
      Pool: UserPool,
    })
    const authDetails = new AuthenticationDetails({
      Username: username,
      Password: password,
    })

    cognitoUser.authenticateUser(authDetails, {
      onSuccess: () => {
        setSessionUser({ email: username })
        setPassword('')
        setLoading(false)
        // First-time users: send to complete profile (profile_complete check happens there)
        window.location.href = '/test/complete-profile'
      },
      onFailure: (err) => {
        const message = err.message || 'Sign in failed'
        const code = err.code || err.name
        const isUnconfirmed = code === 'UserNotConfirmedException' || String(message).includes('confirm')
        const isNotAuthorized = code === 'NotAuthorizedException'
        let displayMessage
        if (isUnconfirmed) {
          displayMessage = 'Account not confirmed. Check your email for the verification code or link, then try again.'
        } else if (isNotAuthorized) {
          displayMessage = 'Sign-in rejected (NotAuthorizedException). Check: user is Enabled in Cognito; password is correct (if you set a new password in the console, use that); you’re using the same environment (dev/prod) as where the user was created.'
        } else {
          displayMessage = code ? `${message} (${code})` : message
        }
        setError(displayMessage)
        setLoading(false)
      },
      newPasswordRequired: () => {
        setError('New password required. Complete in AWS Console or use a different flow.')
        setLoading(false)
      },
    })
  }

  const handleSignOut = () => {
    const cognitoUser = UserPool.getCurrentUser()
    if (cognitoUser) cognitoUser.signOut()
    setSessionUser(null)
    setEmail('')
    setPassword('')
    setError(null)
  }

  const poolConfigured =
    (isDevelopment() && import.meta.env.VITE_COGNITO_USER_POOL_ID_DEV && import.meta.env.VITE_COGNITO_CLIENT_ID_DEV) ||
    (!isDevelopment() && import.meta.env.VITE_COGNITO_USER_POOL_ID_PROD && import.meta.env.VITE_COGNITO_CLIENT_ID_PROD)

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <p className="text-gray-500">Checking session…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <Link to="/test" className="text-gray-600 hover:text-gray-900 font-medium">
          ← Back to test
        </Link>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test: Sign In</h1>
        <p className="mb-6 text-sm text-gray-500">
          Environment: <span className="font-medium text-gray-700">{environment}</span> (UserPool)
        </p>

        {!poolConfigured ? (
          <div className="max-w-md rounded-lg bg-amber-50 border border-amber-200 p-4 text-left text-sm text-amber-900">
            <p className="font-semibold mb-2">Cognito not configured</p>
            <p>
              Set <code className="bg-amber-100 px-1 rounded">VITE_COGNITO_USER_POOL_ID_DEV</code> and{' '}
              <code className="bg-amber-100 px-1 rounded">VITE_COGNITO_CLIENT_ID_DEV</code> in <code className="bg-amber-100 px-1 rounded">.env.local</code> (and _PROD for prod).
            </p>
          </div>
        ) : sessionUser ? (
          <div className="text-center">
            <p className="text-gray-600 mb-1">
              You are signed in as <span className="font-medium">{sessionUser.email}</span>.
            </p>
            <p className="text-sm text-gray-500 mb-4">Environment: {environment}</p>
            <button
              type="button"
              onClick={handleSignOut}
              className="text-sm text-gray-600 hover:text-gray-900 underline"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800 space-y-2">
                <p>{error}</p>
                {error.toLowerCase().includes('incorrect username or password') && (
                  <p className="text-red-700 mt-2">
                    If you just signed up, confirm your email first (use the verification code or link we sent).
                  </p>
                )}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        )}

        <Link to="/test/signup" className="mt-6 text-gray-600 hover:text-gray-900 text-sm">
          Need an account? Go to test sign up
        </Link>
      </main>
    </div>
  )
}
