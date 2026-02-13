import { Navigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'

/**
 * HomeRedirect component
 * Redirects users to their role-specific dashboard if they're logged in
 * Otherwise redirects to the landing page
 */
export default function HomeRedirect() {
  const { role, user, loading } = useUser()

  // Wait for auth to finish loading
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-700"></div>
      </div>
    )
  }

  // If user is not logged in or has no valid role, redirect to landing
  if (!user || !role || role === 'unsigned' || role === 'pending') {
    return <Navigate to="/landing" replace />
  }

  // Redirect to role-specific dashboard
  const dashboardPaths = {
    devops: '/devops/portal',
    admin: '/admin/dashboard',
    parent: '/parent/dashboard',
    tutor: '/tutor/dashboard',
    student: '/student/dashboard'
  }

  const dashboardPath = dashboardPaths[role]
  if (dashboardPath) {
    return <Navigate to={dashboardPath} replace />
  }

  // Fallback to landing if role doesn't have a dashboard
  return <Navigate to="/landing" replace />
}
