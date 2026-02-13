import { useEffect, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

export default function ParentBillings() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        const data = await loadRoleDashboardData()
        if (!cancelled) setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load billing view')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <div className="p-6 text-gray-600">Loading billing...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="parent"
      title="Billings & Packages"
      subtitle="Payments, balances, and package usage"
      statBadges={[
        { label: 'My Students', value: dashboard?.parentStudentIds?.length || 0 },
        { label: 'Relationships', value: dashboard?.parentStudentLinks?.length || 0 },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/parent/dashboard' },
        { label: 'Students', route: '/parent/students' },
        { label: 'Resources', route: '/parent/resources' },
        { label: 'Settings', route: '/parent/settings' },
        { label: 'Billings', route: '/parent/billings' },
      ]}
      checklistLeft={[
        { id: 'balance', label: 'Review package balances' },
        { id: 'invoices', label: 'Check open invoices' },
        { id: 'methods', label: 'Verify payment methods' },
      ]}
      checklistRight={[
        { id: 'forecast', label: 'Forecast next month spend' },
        { id: 'limits', label: 'Confirm usage limits' },
        { id: 'renew', label: 'Plan renewals' },
      ]}
      leftTitle="Billing Ledger"
      leftContent={
        <p className="text-sm text-main-grey-300">
          This section is now wired with authenticated parent context and can be connected to billing tables without refactoring UI again.
        </p>
      }
      rightTitle="Next Data"
      rightContent={
        <div className="rounded-md border border-dashed border-parent-100 p-3 text-sm text-main-grey-300">
          Next data to connect: package balances, invoice history, and payment methods.
        </div>
      }
    />
  )
}
