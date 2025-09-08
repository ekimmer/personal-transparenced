import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

export default function SignUpForm() {
  const { signup } = useAuth()
  // const [fullName, setFullName] = useState('Will Schlachtenhaufen')
  // const [email, setEmail] = useState('will.p.schlach@gmail.com')
  // const [password, setPassword] = useState('Ballsack1234$')
  // const [confirmPassword, setConfirmPassword] = useState('Ballsack1234$')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const [validPassword, setValidPassword] = useState(false)

  //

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
      setValidPassword(isPasswordValid(value)); // ✅ check validity when typing
    }

    if (type === "confirm") {
      setConfirmPassword(value);
    }

    // Matching check happens after both states update
    setPasswordMatch(
      type === "password"
        ? value === confirmPassword
        : password === value
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError("Passwords don't match.")
      return
    }

    try {
      await signup({ fullName, email, password })
      setSuccess(true)
      setFullName('')
      // setEmail('')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (success) {
    return (
      <>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 select-none">
          <div className="bg-white bg-opacity-90 rounded-xl shadow-xl p-8 w-full max-w-md text-center">
            <h2 className="text-2xl font-bold text-orange-400">
              Check Your Email
            </h2>
            <p className="mt-4 text-gray-700">
              We've sent a confirmation link to <strong>{email}</strong>.
              Please verify your email before signing in.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-block bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded-md font-semibold"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-teal-700 to-indigo-800 px-4 pt-36 select-none">
        <form
          onSubmit={handleSubmit}
          className="bg-white bg-opacity-90 backdrop-blur-sm rounded-xl shadow-xl p-8 w-full max-w-md space-y-6"
        >
          <h2 className="text-3xl font-extrabold text-center text-orange-400 select-none">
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
            onChange={changePassword('password')}
            placeholder="Password"
            required
            autoComplete="new-password"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
          />

          <input
            type="password"
            value={confirmPassword}
            onChange={changePassword('confirm')}
            placeholder="Confirm Password"
            required
            autoComplete="new-password"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
          />

          {error && (
            <p className="text-sm text-red-600 font-medium select-none">{error}</p>
          )}

          {!validPassword && password && (
            <p className="text-sm text-red-600 font-medium select-none">
              Password must be at least 8 characters and include uppercase, lowercase, number, and special character.
            </p>
          )}

          {!passwordMatch && confirmPassword && (
            <p className="text-sm text-red-600 font-medium select-none">
              Passwords do not match.
            </p>
          )}

          <button
            type="submit"
            className={`w-full rounded-md py-3 text-white font-semibold shadow-md transition focus:outline-none focus:ring-4 
              ${passwordMatch && validPassword 
                ? "bg-orange-400 hover:bg-orange-500 focus:ring-orange-300" 
                : "bg-gray-400 cursor-not-allowed"
              }`}
            disabled={!(passwordMatch && validPassword)}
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
    </>
  )
}
