/**
 * Email verification page for Cognito sign-up.
 * Link from verification email: /verify?code=123456 (and optionally &email=user@example.com).
 * If email is not in the URL, user can enter it and submit; then we call confirmRegistration.
 */
import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CognitoUser } from 'amazon-cognito-identity-js'
import UserPool from '../../../services/UserPool.js'

export default function VerifyEmail() {
  const [searchParams] = useSearchParams()
  const codeFromUrl = searchParams.get('code')
  const emailFromUrl = searchParams.get('email')?.trim().toLowerCase()

  const [email, setEmail] = useState(emailFromUrl || '')
  const [status, setStatus] = useState('idle') // idle | loading | success | error | need_email
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!codeFromUrl) {
      setStatus('error')
      setErrorMessage('Invalid verification link. Missing code.')
      return
    }
    if (emailFromUrl) {
      tryConfirm(emailFromUrl, codeFromUrl)
    } else {
      setStatus('need_email')
    }
  }, [codeFromUrl, emailFromUrl])

  const tryConfirm = (userEmail, code) => {
    setStatus('loading')
    setErrorMessage('')
    const username = userEmail.trim().toLowerCase()
    const cognitoUser = new CognitoUser({
      Username: username,
      Pool: UserPool,
    })
    cognitoUser.confirmRegistration(code, true, (err) => {
      if (err) {
        setStatus('error')
        setErrorMessage(err.message || 'Verification failed')
        return
      }
      setStatus('success')
    })
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    tryConfirm(email.trim(), codeFromUrl)
  }

  if (status === 'error' && !codeFromUrl) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6 text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Invalid link</h1>
          <p className="text-gray-600 mb-4">{errorMessage}</p>
          <Link to="/test/signup" className="text-blue-600 hover:underline">Sign up again</Link>
          {' · '}
          <Link to="/test/signin" className="text-blue-600 hover:underline">Sign in</Link>
        </div>
      </div>
    )
  }

  if (status === 'need_email' || (status === 'idle' && !emailFromUrl)) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Verify your email</h1>
          <p className="text-gray-600 text-sm mb-4">Enter the email you used to sign up. We’ll use the code from the link you clicked.</p>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="verify-email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                id="verify-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                placeholder="you@example.com"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Verify
            </button>
          </form>
          <p className="mt-4 text-sm text-gray-500">
            <Link to="/test/signin" className="text-blue-600 hover:underline">Back to sign in</Link>
          </p>
        </div>
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6 text-center">
          <p className="text-gray-600">Verifying your email…</p>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-red-200 p-6 text-center">
          <h1 className="text-xl font-semibold text-red-800 mb-2">Verification failed</h1>
          <p className="text-gray-600 mb-4">{errorMessage}</p>
          <Link to="/test/signup" className="text-blue-600 hover:underline">Sign up again</Link>
          {' · '}
          <Link to="/test/signin" className="text-blue-600 hover:underline">Sign in</Link>
        </div>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6 text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Email verified</h1>
          <p className="text-gray-600 mb-4">You can now sign in.</p>
          <Link
            to="/test/signin"
            className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Sign in
          </Link>
        </div>
      </div>
    )
  }

  return null
}
