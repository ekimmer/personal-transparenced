import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import UserPool from '../../services/UserPool.js'
import { TempUser } from '../../services/UserPool.js'

/**
 * Test sign-up: creates Cognito user. After email confirmation, post-confirmation Lambda
 * creates an empty user in DynamoDB (profile_complete: false). When they sign in,
 * send them to Complete Profile to fill Full Name, Email, Organization, Time Zone.
 */
export default function TestSignUp() {
  const [email, setEmail] = useState(TempUser.email)
  const [password, setPassword] = useState(TempUser.password)
  const [submitted, setSubmitted] = useState(false)
  const [err, setErr] = useState(null)

  const onSubmit = (event) => {
    event.preventDefault()
    setErr(null)
    const username = email.trim().toLowerCase()
    UserPool.signUp(username, password, [], null, (err, result) => {
      if (err) {
        setErr(err.message || String(err))
      } else {
        setSubmitted(true)
      }
    })
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <nav className="bg-white border-b border-gray-200 px-4 py-3">
          <Link to="/test" className="text-gray-600 hover:text-gray-900 font-medium">← Back to test</Link>
        </nav>
        <main className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6 text-center">
            <h1 className="text-xl font-semibold text-gray-900 mb-2">Check your email</h1>
            <p className="text-gray-600 text-sm mb-4">
              We sent a verification link to <span className="font-medium">{email.trim().toLowerCase()}</span>.
              Click the link to confirm your account.
            </p>
            <p className="text-gray-600 text-sm mb-4">
              After confirming, sign in and you’ll be asked to complete your profile (name, organization, time zone).
            </p>
            <Link to="/verify" className="text-blue-600 hover:underline">I have a verification code / link</Link>
            <span className="mx-2 text-gray-400">·</span>
            <Link to="/test/signin" className="text-blue-600 hover:underline">Sign in</Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <Link to="/test" className="text-gray-600 hover:text-gray-900 font-medium">← Back to test</Link>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test: Sign Up</h1>
        <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4">
          {err && <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">{err}</div>}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 sm:text-sm" />
          </div>
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer">Sign Up</button>
        </form>
        <Link to="/test/signin" className="mt-4 text-gray-600 hover:text-gray-900 text-sm block">
          Already have an account? Go to test sign in
        </Link>
      </main>
    </div>
  )
}
