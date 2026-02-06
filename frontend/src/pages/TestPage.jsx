import { Link, useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext.jsx'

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
            Signed in as: <span className="font-medium">{user.email ?? user.name ?? user.sub}</span>
          </p>
        )}
      </main>
    </div>
  )
}
