import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Compass, ShieldCheck } from 'lucide-react'
import { useUser } from '../../contexts/UserContext'

const TARGET_ROLES = ['admin', 'parent', 'tutor', 'student']

export default function DevOpsExperience() {
  const navigate = useNavigate()
  const { role, group, changeRole } = useUser()
  const isDevopsGroup = String(group || '').toLowerCase() === 'devops'

  const roleDashboards = useMemo(() => ({
    admin: '/admin/dashboard',
    parent: '/parent/dashboard',
    tutor: '/tutor/dashboard',
    student: '/student/dashboard',
  }), [])

  const handleViewAs = (targetRole) => {
    if (!isDevopsGroup) return
    changeRole(targetRole)
    navigate(roleDashboards[targetRole] || '/')
  }

  const handleReturnToDevOps = () => {
    if (!isDevopsGroup) return
    changeRole('devops')
    navigate('/devops/portal')
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white">
        <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide">
          <Compass className="h-3.5 w-3.5" />
          DevOps Preview
        </p>
        <h1 className="text-3xl font-bold">Experience Preview</h1>
        <p className="mt-2 text-sm text-slate-200">
        DevOps can temporarily view role-specific UI flows from one place.
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-600">Current app role:</p>
        <p className="text-lg font-semibold text-slate-900">{role || 'unknown'}</p>
        <p className="mt-1 text-sm text-slate-600">Auth group: {group || 'unknown'}</p>
      </div>

      {!isDevopsGroup ? (
        <div className="rounded-md border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
          This page is for DevOps users. Sign in with a DevOps account to switch experience modes.
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
            <ShieldCheck className="h-4 w-4 text-slate-500" />
            Switch Experience
          </h2>
          <div className="flex flex-wrap gap-2">
            {TARGET_ROLES.map((targetRole) => (
              <button
                key={targetRole}
                type="button"
                onClick={() => handleViewAs(targetRole)}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                View as {targetRole}
              </button>
            ))}
            <button
              type="button"
              onClick={handleReturnToDevOps}
              className="rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-black"
            >
              Return to DevOps
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
