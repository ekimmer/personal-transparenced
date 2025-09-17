import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../../contexts/UserContext'

const Login = () => {
  const { login, role: authRole } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { role: userRole } = useUser()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    try {
      console.log('Logging in...')
      await login({ email, password })
      console.log(userRole, authRole)
      navigate(userRole === 'unsigned' ? '/' : `/${userRole}/dashboard`)
    } catch (err) {
      // Check if it's a pending approval error
      if (err.message.includes('pending approval')) {
        setError('Your account is pending approval. Please wait for an administrator to approve your account before logging in.')
      } else {
        setError(err.message)
      }
    }
  }

  return (
    <>
      <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-36 select-none">
        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-90 backdrop-blur-sm rounded-xl shadow-xl p-8 w-full max-w-md space-y-6"
        >
          <h2 className="text-3xl font-extrabold text-center text-orange-400 select-none">
            Welcome Back
          </h2>

          <input
            type="email"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />

          <input
            type="password"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm text-orange-400 hover:text-orange-500 font-medium select-none"
            >
              Forgot password?
            </Link>
          </div>

          {error && (
            <p className="text-sm text-red-600 font-medium select-none">{error}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-orange-400 py-3 text-white font-semibold shadow-md hover:bg-orange-500 transition focus:outline-none focus:ring-4 focus:ring-orange-300 select-none"
          >
            Log In
          </button>

          {/* Sign Up Prompt */}
          <p className="text-center text-gray-700 select-none">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-orange-400 hover:text-orange-500 font-semibold"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </>
  )
}

export default Login
