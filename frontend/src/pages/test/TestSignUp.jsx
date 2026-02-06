import { Link } from 'react-router-dom'
import { useUser } from '../../contexts/UserContext.jsx'
import { isOidcConfigured } from '../../config/oidc.js'

/**
 * Minimal test sign-up page. Uses Cognito OIDC redirect (signinRedirect).
 * You do not pass email/password from this app — Cognito Hosted UI collects them on its page.
 */
export default function TestSignUp() {
  const { user, signup } = useUser()
  const configured = isOidcConfigured()

  const handleSignUp = () => {
    signup()
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <Link to="/test" className="text-gray-600 hover:text-gray-900 font-medium">
          ← Back to test
        </Link>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test: Sign Up</h1>
        <p className="text-gray-600 mb-6 text-center max-w-sm">
          Redirects to Cognito Hosted UI. You enter email, password, and any other fields there — this app does not collect them.
        </p>
        {!configured ? (
          <div className="max-w-md rounded-lg bg-amber-50 border border-amber-200 p-4 text-left text-sm text-amber-900">
            <p className="font-semibold mb-2">Cognito not configured</p>
            <p className="mb-2">Add these to <code className="bg-amber-100 px-1 rounded">frontend/.env.local</code> (restart dev server after):</p>
            <pre className="bg-white p-3 rounded overflow-x-auto text-xs">
{`VITE_COGNITO_REGION=us-east-1
VITE_COGNITO_USER_POOL_ID=your_user_pool_id
VITE_COGNITO_CLIENT_ID=your_client_id
VITE_COGNITO_DOMAIN=https://your-domain.auth.us-east-1.amazoncognito.com
VITE_APP_URL=http://localhost:5173`}
            </pre>
            <p className="mt-2">Get User pool ID and Client ID from AWS Console → Cognito → your User pool → App integration.</p>
          </div>
        ) : user ? (
          <p className="text-gray-600 mb-4">
            You are signed in as <span className="font-medium">{user.email ?? user.username ?? user.sub}</span>.
          </p>
        ) : (
          <button
            type="button"
            onClick={handleSignUp}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
          >
            Sign up (Cognito)
          </button>
        )}
        <Link to="/test/signin" className="mt-4 text-gray-600 hover:text-gray-900 text-sm">
          Already have an account? Go to test sign in
        </Link>
      </main>
    </div>
  )
}
