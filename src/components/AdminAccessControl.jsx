import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Users, 
  Shield, 
  UserCheck, 
  UserX, 
  Edit, 
  Eye, 
  Search, 
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  Mail,
  Phone,
  Calendar,
  Settings,
  Key,
  Lock,
  Unlock
} from 'lucide-react';

const AdminAccessControl = () => {
  const { role, user } = useUser();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockUsers = [
      {
        id: "u-admin-1",
        email: "alice.admin@example.com",
        firstName: "Alice",
        lastName: "Nguyen",
        role: "admin",
        status: "active", // active, pending, suspended, inactive
        createdAt: "2025-01-01T00:00:00Z",
        lastLogin: "2025-01-20T10:30:00Z",
        permissions: ["admin:read", "admin:write", "admin:users:manage", "admin:system:manage"],
        tutorsManaged: ["u-tutor-1", "u-tutor-2", "u-tutor-3"],
        timeZone: "America/Chicago",
        phone: "(555) 123-4567",
        department: "Administration"
      },
      {
        id: "u-tutor-1",
        email: "john.martinez@example.com",
        firstName: "John",
        lastName: "Martinez",
        role: "tutor",
        status: "active",
        createdAt: "2025-01-05T00:00:00Z",
        lastLogin: "2025-01-20T09:15:00Z",
        permissions: ["tutor:read", "tutor:students:read", "tutor:sessions:manage"],
        subjects: ["Math", "Physics"],
        hourlyRate: 70,
        timeZone: "America/Chicago",
        phone: "(555) 234-5678",
        experience: "5 years",
        education: "BS Mathematics"
      },
      {
        id: "u-tutor-2",
        email: "lena.park@example.com",
        firstName: "Lena",
        lastName: "Park",
        role: "tutor",
        status: "pending",
        createdAt: "2025-01-15T00:00:00Z",
        lastLogin: null,
        permissions: ["tutor:read"],
        subjects: ["English", "History"],
        hourlyRate: 65,
        timeZone: "America/Chicago",
        phone: "(555) 345-6789",
        experience: "3 years",
        education: "MA English Literature"
      },
      {
        id: "u-parent-1",
        email: "michael.chen@example.com",
        firstName: "Michael",
        lastName: "Chen",
        role: "parent",
        status: "active",
        createdAt: "2025-01-10T00:00:00Z",
        lastLogin: "2025-01-19T14:20:00Z",
        permissions: ["parent:read", "parent:students:read", "parent:billing:read"],
        students: ["u-student-1"],
        timeZone: "America/Chicago",
        phone: "(555) 456-7890"
      },
      {
        id: "u-student-1",
        email: "sophia.chen@example.com",
        firstName: "Sophia",
        lastName: "Chen",
        role: "student",
        status: "active",
        createdAt: "2025-01-10T00:00:00Z",
        lastLogin: "2025-01-18T16:45:00Z",
        permissions: ["student:read", "student:calendar:read"],
        gradeLevel: 10,
        parentId: "u-parent-1",
        timeZone: "America/Chicago"
      },
      {
        id: "u-tutor-3",
        email: "omar.hassan@example.com",
        firstName: "Omar",
        lastName: "Hassan",
        role: "tutor",
        status: "suspended",
        createdAt: "2025-01-08T00:00:00Z",
        lastLogin: "2025-01-15T11:30:00Z",
        permissions: ["tutor:read"],
        subjects: ["Chemistry", "Biology"],
        hourlyRate: 75,
        timeZone: "America/Chicago",
        phone: "(555) 567-8901",
        experience: "7 years",
        education: "PhD Chemistry",
        suspensionReason: "Policy violation"
      }
    ];

    setUsers(mockUsers);
  }, []);

  const isAdmin = role === 'admin';

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      suspended: 'bg-red-100 text-red-800',
      inactive: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      active: CheckCircle,
      pending: Clock,
      suspended: UserX,
      inactive: UserX
    };
    const Icon = icons[status] || Clock;
    return <Icon className="h-4 w-4" />;
  };

  const getRoleColor = (role) => {
    const colors = {
      admin: 'bg-purple-100 text-purple-800',
      tutor: 'bg-blue-100 text-blue-800',
      parent: 'bg-green-100 text-green-800',
      student: 'bg-orange-100 text-orange-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleStatusChange = (userId, newStatus) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, status: newStatus, updatedAt: new Date().toISOString() }
        : u
    ));
  };

  const handleRoleChange = (userId, newRole) => {
    // TODO: Implement role change with proper permission updates
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, role: newRole, updatedAt: new Date().toISOString() }
        : u
    ));
  };

  const handlePermissionUpdate = (userId, newPermissions) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, permissions: newPermissions, updatedAt: new Date().toISOString() }
        : u
    ));
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const UserCard = ({ user }) => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {user.firstName} {user.lastName}
              </h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
              {user.role}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(user.status)}`}>
              {getStatusIcon(user.status)}
              <span className="ml-1 capitalize">{user.status}</span>
            </span>
          </div>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            Joined: {formatDate(user.createdAt)}
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            Last Login: {formatDate(user.lastLogin)}
          </div>
          {user.phone && (
            <div className="flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              {user.phone}
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => {
              setSelectedUser(user);
              setShowModal(true);
              setIsEditing(false);
            }}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center justify-center"
          >
            <Eye className="h-4 w-4 mr-1" />
            View Details
          </button>
          <button 
            onClick={() => {
              setSelectedUser(user);
              setShowModal(true);
              setIsEditing(true);
            }}
            className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm flex items-center"
          >
            <Edit className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const UserModal = ({ user, onClose }) => {
    const [editData, setEditData] = useState({
      role: user?.role || '',
      status: user?.status || '',
      permissions: user?.permissions || []
    });

    const availablePermissions = {
      admin: [
        'admin:read', 'admin:write', 'admin:users:manage', 'admin:system:manage',
        'admin:reports:read', 'admin:settings:manage'
      ],
      tutor: [
        'tutor:read', 'tutor:write', 'tutor:students:read', 'tutor:sessions:manage',
        'tutor:resources:read', 'tutor:reports:read'
      ],
      parent: [
        'parent:read', 'parent:students:read', 'parent:billing:read',
        'parent:calendar:read', 'parent:reports:read'
      ],
      student: [
        'student:read', 'student:calendar:read', 'student:reports:read'
      ]
    };

    const handlePermissionToggle = (permission) => {
      const newPermissions = editData.permissions.includes(permission)
        ? editData.permissions.filter(p => p !== permission)
        : [...editData.permissions, permission];
      setEditData({ ...editData, permissions: newPermissions });
    };

    const handleSave = () => {
      if (editData.role !== user.role) {
        handleRoleChange(user.id, editData.role);
      }
      if (editData.status !== user.status) {
        handleStatusChange(user.id, editData.status);
      }
      if (JSON.stringify(editData.permissions) !== JSON.stringify(user.permissions)) {
        handlePermissionUpdate(user.id, editData.permissions);
      }
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {isEditing ? 'Edit User' : 'User Details'}
              </h2>
              <div className="flex space-x-2">
                {!isEditing && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                )}
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <p className="text-gray-900">{user.firstName} {user.lastName}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-gray-900">{user.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Time Zone</label>
                    <p className="text-gray-900">{user.timeZone}</p>
                  </div>
                </div>
              </div>

              {/* Role and Status */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Access Control</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Role</label>
                    {isEditing ? (
                      <select
                        value={editData.role}
                        onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="admin">Admin</option>
                        <option value="tutor">Tutor</option>
                        <option value="parent">Parent</option>
                        <option value="student">Student</option>
                      </select>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    {isEditing ? (
                      <select
                        value={editData.status}
                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    ) : (
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Permissions</h3>
                {isEditing ? (
                  <div className="space-y-2">
                    {availablePermissions[editData.role]?.map(permission => (
                      <label key={permission} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={editData.permissions.includes(permission)}
                          onChange={() => handlePermissionToggle(permission)}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{permission}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.permissions.map(permission => (
                      <span key={permission} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {permission}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Additional Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>Created:</strong> {formatDate(user.createdAt)}
                  </div>
                  <div>
                    <strong>Last Login:</strong> {formatDate(user.lastLogin)}
                  </div>
                  {user.subjects && (
                    <div>
                      <strong>Subjects:</strong> {user.subjects.join(', ')}
                    </div>
                  )}
                  {user.gradeLevel && (
                    <div>
                      <strong>Grade Level:</strong> {user.gradeLevel}
                    </div>
                  )}
                  {user.suspensionReason && (
                    <div className="col-span-2">
                      <strong>Suspension Reason:</strong> {user.suspensionReason}
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              {isEditing && (
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const getStats = () => {
    return {
      total: users.length,
      active: users.filter(u => u.status === 'active').length,
      pending: users.filter(u => u.status === 'pending').length,
      suspended: users.filter(u => u.status === 'suspended').length,
      admins: users.filter(u => u.role === 'admin').length,
      tutors: users.filter(u => u.role === 'tutor').length,
      parents: users.filter(u => u.role === 'parent').length,
      students: users.filter(u => u.role === 'student').length
    };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Access Control</h1>
          <p className="text-gray-600">
            Manage user roles, permissions, and access levels
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <UserCheck className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.active}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <UserX className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Suspended</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.suspended}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Role Distribution */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Admins</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.admins}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Tutors</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.tutors}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Parents</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.parents}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Students</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.students}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="tutor">Tutor</option>
                <option value="parent">Parent</option>
                <option value="student">Student</option>
              </select>
            </div>
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="suspended">Suspended</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* User Modal */}
        {selectedUser && (
          <UserModal 
            user={selectedUser} 
            onClose={() => {
              setSelectedUser(null);
              setShowModal(false);
              setIsEditing(false);
            }} 
          />
        )}
      </div>
    </div>
  );
};

export default AdminAccessControl;



