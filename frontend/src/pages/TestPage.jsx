import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext.jsx'

/** Return a string safe to render; never a function (e.g. user.sub can be a method on CognitoUser). */
function getSignedInLabel(user) {
  if (user?.email && typeof user.email === 'string') return user.email
  if (user?.name && typeof user.name === 'string') return user.name
  if (typeof user?.getUsername === 'function') return user.getUsername()
  if (user?.username && typeof user.username === 'string') return user.username
  if (user?.id && typeof user.id === 'string') return user.id
  if (user?.sub != null && typeof user.sub !== 'function') return String(user.sub)
  return 'Signed in'
}

export default function TestPage() {
  const { user, logout } = useUser()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await logout()
    navigate('/test')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <span className="font-medium text-gray-800">Test Page</span>
        <div className="flex items-center gap-4">
          <Link
            to="/test/signin"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Sign In
          </Link>
          <Link
            to="/test/signup"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Sign Up
          </Link>
          <Link
            to="/test/complete-profile"
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Complete profile
          </Link>
          {user ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Sign Out
            </button>
          ) : null}
        </div>
      </nav>
      <main className="p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test Page</h1>
        <p className="text-gray-600">
          Route: <code className="bg-gray-200 px-1 rounded">/test</code>
        </p>
        {user && (
          <p className="text-gray-600 mt-2">
            Signed in as: <span className="font-medium">{getSignedInLabel(user)}</span>
          </p>
        )}
      </main>
    </div>
  )
}
