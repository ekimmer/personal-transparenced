import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCognitoSession, ensureUser, updateProfile } from '../../services/userProfileApi.js'

/**
 * Complete your profile after first sign-in.
 * If not signed in (UserPool), redirects to test sign-in.
 * If profile_complete is already true, shows "All set" and link back.
 * Otherwise shows form: Full Name, Email, Organization, Time Zone.
 */
export default function TestCompleteProfile() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading') // loading | form | success | error
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState(null)
  const [form, setForm] = useState({
    display_name: '',
    email: '',
    organization_name: '',
    time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function run() {
      const session = await getCognitoSession()
      if (!session?.sub) {
        if (!cancelled) navigate('/test/signin', { replace: true })
        return
      }
      try {
        const data = await ensureUser(session.sub, session.email, session.idToken)
        if (cancelled) return
        setProfile(data)
        setForm((prev) => ({
          ...prev,
          display_name: data.display_name || prev.display_name,
          email: data.email || session.email || prev.email,
          organization_name: data.organization_name || prev.organization_name,
          time_zone: data.time_zone || prev.time_zone,
        }))
        setStatus(data.profile_complete ? 'success' : 'form')
      } catch (e) {
        if (!cancelled) {
          setError(e.message || String(e))
          setStatus('error')
        }
      }
    }
    run()
    return () => { cancelled = true }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const session = await getCognitoSession()
    if (!session?.sub) return
    setSaving(true)
    setError(null)
    try {
      await updateProfile(
        session.sub,
        {
          display_name: form.display_name,
          email: form.email,
          organization_name: form.organization_name,
          time_zone: form.time_zone,
          profile_complete: true,
        },
        session.idToken
      )
      setProfile((p) => ({ ...p, profile_complete: true }))
      setStatus('success')
    } catch (e) {
      setError(e.message || String(e))
    } finally {
      setSaving(false)
    }
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <p className="text-gray-500">Loading…</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h1>
          <p className="text-red-600 text-sm mb-4">{error}</p>
          <p className="text-gray-600 text-sm mb-4">
            Make sure <code className="bg-gray-100 px-1 rounded">VITE_API_URL</code> points to your API Gateway (e.g. https://xxx.execute-api.region.amazonaws.com/dev).
          </p>
          <Link to="/test/signin" className="text-blue-600 hover:underline">Back to sign in</Link>
        </div>
      </div>
    )
  }

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-lg bg-white border border-gray-200 p-6 text-center">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">You’re all set</h1>
          <p className="text-gray-600 text-sm mb-4">Your profile is complete. You can sign in anytime and return to the app.</p>
          <Link to="/test" className="text-blue-600 hover:underline">Back to test</Link>
          {' · '}
          <Link to="/test/signin" className="text-blue-600 hover:underline">Sign in</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-4 py-3">
        <Link to="/test" className="text-gray-600 hover:text-gray-900 font-medium">← Back to test</Link>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Complete your profile</h1>
        <p className="text-gray-600 text-sm mb-6">We need a few details before you can continue.</p>
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800">{error}</div>
          )}
          <div>
            <label htmlFor="display_name" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input
              id="display_name"
              type="text"
              value={form.display_name}
              onChange={(e) => setForm((p) => ({ ...p, display_name: e.target.value }))}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="organization_name" className="block text-sm font-medium text-gray-700 mb-1">Organization</label>
            <input
              id="organization_name"
              type="text"
              value={form.organization_name}
              onChange={(e) => setForm((p) => ({ ...p, organization_name: e.target.value }))}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="Acme Tutoring"
            />
          </div>
          <div>
            <label htmlFor="time_zone" className="block text-sm font-medium text-gray-700 mb-1">Time zone</label>
            <input
              id="time_zone"
              type="text"
              value={form.time_zone}
              onChange={(e) => setForm((p) => ({ ...p, time_zone: e.target.value }))}
              className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="America/New_York"
            />
            <p className="mt-1 text-xs text-gray-500">e.g. America/New_York (we’ll add a picker later)</p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving…' : 'Save and continue'}
          </button>
        </form>
      </main>
    </div>
  )
}
