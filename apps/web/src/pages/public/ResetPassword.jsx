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
    <>
      <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-36 select-none">
        <form
          onSubmit={handleReset}
          className="bg-white bg-opacity-90 backdrop-blur-sm rounded-xl shadow-xl p-8 w-full max-w-md space-y-6"
        >
          <h2 className="text-3xl font-extrabold text-center text-orange-400 select-none">
            Reset Your Password
          </h2>

          <p className="text-center text-gray-700 select-none">
            Enter your email address and we’ll send you a link to reset your password.
          </p>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            autoComplete="email"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
          />

          {error && (
            <p className="text-sm text-red-600 font-medium select-none">{error}</p>
          )}

          {success && (
            <p className="text-sm text-green-600 font-medium select-none">{success}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-orange-400 py-3 text-white font-semibold shadow-md hover:bg-orange-500 transition focus:outline-none focus:ring-4 focus:ring-orange-300 disabled:opacity-60"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>

          <Link
            to="/login"
            className="block text-center text-orange-400 hover:text-orange-500 font-semibold select-none"
          >
            Back to Login
          </Link>
        </form>
      </div>
    </>
  )
}
