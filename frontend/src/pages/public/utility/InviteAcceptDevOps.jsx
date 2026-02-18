import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { consumeInvite, getInviteByToken } from '../../../services/inviteService'
import { useUser } from '../../../contexts/UserContext'

export default function InviteAcceptDevOps() {
  const { token } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useUser()
  const [inviteLoading, setInviteLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [invite, setInvite] = useState({
    email: searchParams.get('email') || '',
    inviterName: '',
  })

  useEffect(() => {
    let cancelled = false
    setInviteLoading(true)
    getInviteByToken(token, 'devops')
      .then((data) => {
        if (cancelled) return
        setInvite({
          email: data?.email || invite.email,
          inviterName: data?.inviterName || '',
        })
      })
      .catch((e) => {
        if (cancelled) return
        setError(e.message || 'This invite is invalid or expired')
      })
      .finally(() => {
        if (!cancelled) setInviteLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token])

  const handleAccept = async () => {
    setSubmitting(true)
    setError('')
    setSuccess('')
    try {
      if (!user) {
        localStorage.setItem('pending_invite_accept_v1', JSON.stringify({ inviteId: token, role: 'devops' }))
        const email = encodeURIComponent(invite.email || searchParams.get('email') || '')
        navigate(`/signup?email=${email}&invite=devops`)
        return
      }
      await consumeInvite({ inviteId: token, role: 'devops' })
      setSuccess('DevOps access granted. Please sign out and sign in again to refresh your permissions.')
    } catch (e) {
      if (e?.status === 401) {
        localStorage.setItem('pending_invite_accept_v1', JSON.stringify({ inviteId: token, role: 'devops' }))
        const email = encodeURIComponent(invite.email || searchParams.get('email') || '')
        navigate(`/login?email=${email}&invite=devops`)
        return
      }
      setError(e.message || 'Could not accept invite')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl items-center p-6">
      <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Accept DevOps Invite</h1>
        <p className="mb-6 text-gray-600">
          Sign in with the invited email to claim DevOps access.
        </p>

        {error ? (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}
        {success ? (
          <div className="mb-4 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</div>
        ) : null}

        {inviteLoading ? (
          <p className="text-gray-600">Loading invite...</p>
        ) : (
          <>
            <div className="mb-6 rounded-md bg-gray-50 p-4 text-sm text-gray-700">
              <p><strong>Invited email:</strong> {invite.email || '(not provided)'}</p>
              <p><strong>Invited by:</strong> {invite.inviterName || 'Team member'}</p>
            </div>
            <button
              type="button"
              onClick={handleAccept}
              disabled={submitting}
              className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? 'Claiming Access...' : 'Accept Invite'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
