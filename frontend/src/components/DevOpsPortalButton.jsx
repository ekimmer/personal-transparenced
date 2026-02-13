import { useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

export default function DevOpsPortalButton() {
  const navigate = useNavigate()
  const { group, role, changeRole } = useUser()
  const isDevopsGroup = String(group || '').toLowerCase() === 'devops'

  if (!isDevopsGroup) return null

  const goToPortal = () => {
    if (role !== 'devops') changeRole('devops')
    setTimeout(() => {
      navigate('/devops/portal')
    }, 25)
  }

  return (
    <button
      type="button"
      onClick={goToPortal}
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white shadow-lg hover:bg-black"
      title="Return to DevOps Portal"
    >
      <Shield className="h-4 w-4" />
      DevOps Portal
    </button>
  )
}
