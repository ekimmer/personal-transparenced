import { Link, useLocation } from 'react-router-dom'
import { ShieldX, ArrowLeft, Home, AlertTriangle } from 'lucide-react'
import { useUser } from '../../contexts/UserContext'

export default function PermissionDenied() {
  const location = useLocation()
  const { role: userRole } = useUser()
  const from = location.state?.from?.pathname || '/'
  const reason = location.state?.reason || 'Access denied'

  // Get the attempted route name for better messaging
  const attemptedRoute = from.split('/').filter(Boolean).join(' → ').replace(/\b\w/g, l => l.toUpperCase()) || 'Home'

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Icon */}
        <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <ShieldX className="w-10 h-10 text-red-600" />
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Access Denied
        </h1>

        {/* Detailed Message */}
        <div className="mb-6">
          <p className="text-gray-600 mb-4 leading-relaxed">
            You don't have permission to access this page.
          </p>
          
          {/* Attempted Access Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-center text-sm text-gray-600 mb-2">
              <AlertTriangle className="w-4 h-4 mr-2" />
              <span className="font-medium">Attempted Access:</span>
            </div>
            <p className="text-gray-800 font-medium">{attemptedRoute}</p>
          </div>

          {/* User Role Info */}
          {userRole && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center text-sm text-blue-600 mb-1">
                <span className="font-medium">Your Role:</span>
              </div>
              <p className="text-blue-800 font-medium capitalize">{userRole}</p>
            </div>
          )}

          {/* Reason */}
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center justify-center text-sm text-yellow-600 mb-1">
              <span className="font-medium">Reason:</span>
            </div>
            <p className="text-yellow-800 text-sm">{reason}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          {/* Go Back Button */}
          <Link
            to={from}
            className="w-full inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Go Back
          </Link>

          {/* Home Button */}
          <Link
            to="/"
            className="w-full inline-flex items-center justify-center px-6 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-500 transition-colors duration-200 font-medium"
          >
            <Home className="w-5 h-5 mr-2" />
            Go Home
          </Link>
        </div>

        {/* Additional Help */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            Need access to this page?
          </p>
          <p className="text-sm text-gray-500">
            Contact your administrator to request the appropriate permissions.
          </p>
        </div>
      </div>
    </div>
  )
}
