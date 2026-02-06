import React, { useState, useEffect } from 'react'
import apiClient from '../../services/apiClient'

const UserApprovals = () => {
  const [pendingUsers, setPendingUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionLoading, setActionLoading] = useState(null)

  useEffect(() => {
    fetchPendingUsers()
  }, [])

  // ============================================
  // FAKE API CALL - TO BE REPLACED WITH REAL API
  // ============================================
  const fetchPendingUsers = async () => {
    try {
      setLoading(true)
      // TODO: Create admin endpoint /api/admin/users/pending
      // For now, using a placeholder - this endpoint needs to be created in the API
      const { data, error } = await apiClient.request('/api/admin/users/pending', {
        method: 'GET',
      })

      if (error) {
        // If endpoint doesn't exist yet, show helpful message
        if (error.status === 404) {
          setError('Admin endpoints not yet implemented. Please create /api/admin/users/pending endpoint in the API.')
        } else {
          throw new Error(error.message)
        }
        return
      }

      // Map API response to expected format
      const users = Array.isArray(data) ? data : (data?.users || [])
      setPendingUsers(users.map(user => ({
        ...user,
        id: user._id || user.id,
        full_name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
        tier: user.role || 'user',
        created_at: user.createdAt || user.created_at
      })))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleUserAction = async (userId, action, newRole = null) => {
    try {
      setActionLoading(userId)
      
      // TODO: Create admin endpoint /api/admin/users/:id/approve or /api/admin/users/:id/reject
      // ============================================
      // FAKE API CALL - TO BE REPLACED WITH REAL API
      // ============================================
      const endpoint = `/api/admin/users/${userId}/${action === 'approve' ? 'approve' : 'reject'}`
      const body = action === 'approve' && newRole ? { role: newRole } : {}

      const { data, error } = await apiClient.request(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      })

      if (error) {
        if (error.status === 404) {
          setError('Admin endpoints not yet implemented. Please create admin user management endpoints in the API.')
        } else {
          throw new Error(error.message)
        }
        return
      }

      // Refresh the list
      await fetchPendingUsers()
    } catch (err) {
      setError(err.message)
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-400"></div>
          <p className="mt-2 text-gray-600">Loading pending users...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-600">Error: {error}</p>
          <button 
            onClick={fetchPendingUsers}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">User Approvals</h1>
        <p className="mt-2 text-gray-600">
          Review and approve pending user registrations
        </p>
      </div>

      {pendingUsers.length === 0 ? (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">👥</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No pending users</h3>
          <p className="text-gray-600">All users have been reviewed.</p>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              Pending Users ({pendingUsers.length})
            </h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {pendingUsers.map((user) => (
              <div key={user.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                          <span className="text-orange-600 font-medium text-sm">
                            {user.full_name?.charAt(0)?.toUpperCase() || '?'}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center">
                          <h3 className="text-sm font-medium text-gray-900">
                            {user.full_name || user.email || 'No name provided'}
                          </h3>
                          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            {user.tier || user.role || 'user'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">{user.email}</p>
                        <p className="text-xs text-gray-400">
                          Signed up: {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {/* Role Selection for Approval */}
                    <select 
                      data-user-id={user.id}
                      className="text-sm border border-gray-300 rounded-md px-3 py-1"
                      defaultValue=""
                    >
                      <option value="" disabled>Select Role</option>
                      <option value="student">Student</option>
                      <option value="tutor">Tutor</option>
                      <option value="parent">Parent</option>
                    </select>
                    
                    <button
                      onClick={() => {
                        const roleSelect = document.querySelector(`select[data-user-id="${user.id}"]`)
                        const selectedRole = roleSelect?.value
                        if (selectedRole) {
                          handleUserAction(user.id, 'approve', selectedRole)
                        } else {
                          alert('Please select a role before approving')
                        }
                      }}
                      disabled={actionLoading === user.id}
                      className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:opacity-50"
                    >
                      {actionLoading === user.id ? 'Approving...' : 'Approve'}
                    </button>
                    
                    <button
                      onClick={() => handleUserAction(user.id, 'reject')}
                      disabled={actionLoading === user.id}
                      className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      {actionLoading === user.id ? 'Rejecting...' : 'Reject'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default UserApprovals
