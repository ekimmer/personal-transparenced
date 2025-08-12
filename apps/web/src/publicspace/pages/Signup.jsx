import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@tutor/frontend'

export default function SignUpForm() {
  const { signup } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (password !== confirmPassword) {
      setError("Passwords don't match.")
      return
    }

    try {
      await signup({ fullName, city, email, password })
      setSuccess('Sign-up successful! Check your email to confirm your account.')
      setFullName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-36 select-none">
      <form
        onSubmit={handleSubmit}
        className="bg-white bg-opacity-90 backdrop-blur-sm rounded-xl shadow-xl p-8 w-full max-w-md space-y-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-gray-900 select-none">
          Create your account
        </h2>

        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          required
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          autoComplete="email"
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          autoComplete="new-password"
          className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
        />

        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm Password"
          required
          autoComplete="new-password"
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
          className="w-full rounded-md bg-orange-400 py-3 text-white font-semibold shadow-md hover:bg-orange-500 transition focus:outline-none focus:ring-4 focus:ring-orange-300"
        >
          Create Account
        </button>

        <p className="text-center text-gray-700 select-none">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-orange-400 hover:text-orange-500 font-semibold"
          >
            Sign In
          </Link>
        </p>
      </form>
    </div>
  )
}
