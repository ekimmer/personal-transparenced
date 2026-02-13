import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ClipboardCopy, History, Mail, RefreshCw, ShieldCheck, ShieldX, Users } from 'lucide-react'
import apiClient from '../../services/apiClient'
import { useUser } from '../../contexts/UserContext'

export default function DevOpsPortal() {
  const navigate = useNavigate()
  const { changeRole, group } = useUser()
  const [email, setEmail] = useState('')
  const [expiresMode, setExpiresMode] = useState('72')
  const [customHours, setCustomHours] = useState(72)
  const [invites, setInvites] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [actionInviteId, setActionInviteId] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [auditEntries, setAuditEntries] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const isDevopsGroup = String(group || '').toLowerCase() === 'devops'

  const getInviteStatus = (invite) => {
    if (invite.used_at) return 'Used'
    if (invite.revoked_at) return 'Revoked'
    if (invite.expires_at && new Date(invite.expires_at).getTime() < Date.now()) return 'Expired'
    return 'Active'
  }

  const resolveExpiresInHours = () => {
    if (expiresMode === 'never') return null
    if (expiresMode === 'custom') {
      const value = Number(customHours)
      if (!Number.isFinite(value) || value < 1) return null
      return value
    }
    return Number(expiresMode)
  }

  const getStatusClassName = (status) => {
    if (status === 'Active') return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    if (status === 'Used') return 'bg-blue-50 text-blue-700 border-blue-200'
    if (status === 'Revoked') return 'bg-rose-50 text-rose-700 border-rose-200'
    return 'bg-amber-50 text-amber-700 border-amber-200'
  }

  const loadInvites = async () => {
    setLoading(true)
    setError('')
    const { data, error: loadError } = await apiClient.request('/api/devops/invites', { method: 'GET' })
    if (loadError) {
      if (loadError.status === 404 && apiClient.baseUrl?.includes('localhost:9090')) {
        setError('Local backend is running but missing /api/devops routes. Restart backend with latest code or point VITE_API_URL to deployed API.')
      } else {
        setError(loadError.message || 'Could not load invites')
      }
      setLoading(false)
      return
    }
    setInvites(Array.isArray(data?.invites) ? data.invites : [])
    setLoading(false)
  }

  const loadAudit = async () => {
    const { data, error: auditError } = await apiClient.request('/api/devops/audit?limit=100', { method: 'GET' })
    if (auditError) {
      if (auditError.status === 404 && apiClient.baseUrl?.includes('localhost:9090')) {
        setError('Local backend is running but missing /api/devops routes. Restart backend with latest code or point VITE_API_URL to deployed API.')
      }
      return
    }
    setAuditEntries(Array.isArray(data?.entries) ? data.entries : [])
  }

  useEffect(() => {
    loadInvites()
    loadAudit()
  }, [])

  const handleCreateInvite = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')
    const { data, error: createError } = await apiClient.request('/api/devops/invites', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        expiresInHours: resolveExpiresInHours(),
      }),
    })
    if (createError) {
      setError(createError.message || 'Could not create invite')
      setSubmitting(false)
      return
    }
    setEmail('')
    const emailMessage = data?.emailSent
      ? 'Invite email sent.'
      : 'Invite created. Email sending is not configured; copy the link below.'
    setSuccess(`${emailMessage} Link: ${data?.inviteUrl || ''}`)
    await loadInvites()
    await loadAudit()
    setSubmitting(false)
  }

  const copyToClipboard = async (text) => {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setSuccess('Invite link copied to clipboard.')
    } catch {
      setError('Could not copy link. Please copy manually.')
    }
  }

  const handleRevoke = async (inviteId) => {
    setActionInviteId(inviteId)
    setError('')
    setSuccess('')
    const { error: revokeError } = await apiClient.request(`/api/devops/invites/${encodeURIComponent(inviteId)}/revoke`, {
      method: 'POST',
    })
    if (revokeError) {
      setError(revokeError.message || 'Could not revoke invite')
      setActionInviteId('')
      return
    }
    setSuccess('Invite revoked.')
    await loadInvites()
    await loadAudit()
    setActionInviteId('')
  }

  const handleResend = async (inviteId) => {
    setActionInviteId(inviteId)
    setError('')
    setSuccess('')
    const { data, error: resendError } = await apiClient.request(`/api/devops/invites/${encodeURIComponent(inviteId)}/resend`, {
      method: 'POST',
    })
    if (resendError) {
      setError(resendError.message || 'Could not resend invite')
      setActionInviteId('')
      return
    }
    if (data?.emailSent) {
      setSuccess('Invite email resent.')
    } else {
      setSuccess(`Invite resent action completed, but email was not sent. Link: ${data?.inviteUrl || ''}`)
    }
    await loadInvites()
    await loadAudit()
    setActionInviteId('')
  }

  const filteredInvites = invites
    .slice()
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .filter((invite) => {
      if (statusFilter === 'all') return true
      return getInviteStatus(invite).toLowerCase() === statusFilter
    })

  const viewAsRole = (targetRole, targetPath) => {
    if (!isDevopsGroup) return
    changeRole(targetRole)
    setTimeout(() => {
      navigate(targetPath)
    }, 25)
  }

  const totalInvites = invites.length
  const activeInvites = invites.filter((invite) => getInviteStatus(invite) === 'Active').length
  const consumedInvites = invites.filter((invite) => getInviteStatus(invite) === 'Used').length
  const revokedInvites = invites.filter((invite) => getInviteStatus(invite) === 'Revoked').length

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-8 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide">
              <ShieldCheck className="h-3.5 w-3.5" />
              DevOps Control Center
            </p>
            <h1 className="text-3xl font-bold">DevOps Portal</h1>
            <p className="mt-2 text-sm text-slate-200">
              Manage DevOps access, lifecycle operations, and audit visibility in one place.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/devops/experience')}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Open Experience Preview
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Total Invites</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{totalInvites}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-emerald-700">Active</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-800">{activeInvites}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-blue-700">Consumed</p>
          <p className="mt-2 text-2xl font-semibold text-blue-800">{consumedInvites}</p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-rose-700">Revoked</p>
          <p className="mt-2 text-2xl font-semibold text-rose-800">{revokedInvites}</p>
        </div>
      </div>

      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Quick Role Preview</h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => viewAsRole('admin', '/admin/dashboard')}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Admin
          </button>
          <button
            type="button"
            onClick={() => viewAsRole('tutor', '/tutor/dashboard')}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Tutor
          </button>
          <button
            type="button"
            onClick={() => viewAsRole('parent', '/parent/dashboard')}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Parent
          </button>
          <button
            type="button"
            onClick={() => viewAsRole('student', '/student/dashboard')}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Student
          </button>
          <button
            type="button"
            onClick={() => viewAsRole('devops', '/devops/portal')}
            className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-black"
          >
            Return to DevOps
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : null}
      {success ? (
        <div className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 break-all">{success}</div>
      ) : null}

      <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
          <Mail className="h-4 w-4 text-slate-500" />
          Create DevOps Invite
        </h2>
        <form onSubmit={handleCreateInvite} className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-slate-600 focus:outline-none"
              placeholder="teammate@company.com"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Expiration</label>
            <select
              value={expiresMode}
              onChange={(e) => setExpiresMode(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-slate-600 focus:outline-none"
            >
              <option value="24">1 day</option>
              <option value="72">3 days</option>
              <option value="168">1 week</option>
              <option value="336">2 weeks</option>
              <option value="never">No expiration</option>
              <option value="custom">Custom hours</option>
            </select>
            {expiresMode === 'custom' ? (
              <input
                type="number"
                min={1}
                max={8760}
                value={customHours}
                onChange={(e) => setCustomHours(e.target.value)}
                className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 focus:border-slate-600 focus:outline-none"
                placeholder="Enter custom hours"
              />
            ) : null}
          </div>
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-black disabled:opacity-50"
            >
              {submitting ? 'Creating...' : 'Create Invite'}
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Users className="h-4 w-4 text-slate-500" />
            Recent DevOps Invites
          </h2>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-1 text-sm"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="used">Used</option>
            <option value="expired">Expired</option>
            <option value="revoked">Revoked</option>
          </select>
        </div>
        {loading ? (
          <p className="text-gray-600">Loading invites...</p>
        ) : filteredInvites.length === 0 ? (
          <p className="text-gray-600">No invites yet.</p>
        ) : (
          <div className="space-y-3">
            {filteredInvites.map((invite) => {
                const status = getInviteStatus(invite)
                const inviteUrl = `${window.location.origin}/invite/accept/devops/${invite.invite_id}?email=${encodeURIComponent(invite.email || '')}`
                const isActive = status === 'Active'
                return (
                  <div key={invite.invite_id} className="rounded-lg border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-slate-900">{invite.email}</p>
                      <span className={`rounded-full border px-2 py-0.5 text-xs font-medium ${getStatusClassName(status)}`}>
                        {status}
                      </span>
                    </div>
                    <div className="mt-2 grid gap-1 text-sm text-slate-600 md:grid-cols-2">
                      <p>Created: {invite.created_at}</p>
                      <p>Expires: {invite.expires_at || 'Never'}</p>
                      {invite.last_emailed_at ? <p>Last emailed: {invite.last_emailed_at}</p> : <p>Last emailed: n/a</p>}
                      {invite.used_at ? <p>Used at: {invite.used_at}</p> : <p>Used at: n/a</p>}
                      {invite.revoked_at ? <p>Revoked at: {invite.revoked_at}</p> : <p>Revoked at: n/a</p>}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(inviteUrl)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <ClipboardCopy className="h-3.5 w-3.5" />
                        Copy Link
                      </button>
                      {isActive ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleResend(invite.invite_id)}
                            disabled={actionInviteId === invite.invite_id}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            {actionInviteId === invite.invite_id ? 'Working...' : 'Resend'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRevoke(invite.invite_id)}
                            disabled={actionInviteId === invite.invite_id}
                            className="inline-flex items-center gap-1 rounded-md border border-rose-300 px-3 py-1.5 text-sm text-rose-700 hover:bg-rose-50 disabled:opacity-50"
                          >
                            <ShieldX className="h-3.5 w-3.5" />
                            {actionInviteId === invite.invite_id ? 'Working...' : 'Revoke'}
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>
                )
              })}
          </div>
        )}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
          <History className="h-4 w-4 text-slate-500" />
          DevOps Audit Log
        </h2>
        {auditEntries.length === 0 ? (
          <p className="text-slate-600">No audit entries yet.</p>
        ) : (
          <div className="space-y-2">
            {auditEntries.map((entry) => (
              <div key={entry.SK} className="rounded-md border border-slate-200 px-3 py-2 text-sm">
                <p className="font-medium capitalize text-slate-900">{String(entry.action || '').replaceAll('_', ' ')}</p>
                <p className="text-slate-600">When: {entry.created_at}</p>
                <p className="text-slate-600">Actor: {entry.actor_email || entry.actor_sub}</p>
                <p className="text-slate-600">Target: {entry.target_email || '-'}</p>
                <p className="text-slate-600">Invite ID: {entry.invite_id || '-'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
