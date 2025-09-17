import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { 
  Users, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  BookOpen,
  MessageSquare,
  BarChart3,
  UserPlus,
  Settings,
  Activity,
  Target,
  Award,
  FileText,
  Video,
  Star,
  Eye,
  UserCheck,
  UserX
} from 'lucide-react';
import { data } from '../../data/fake_data';

const AdminDashboard = () => {
  const { user, role } = useUser();
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    totalTutors: 0,
    totalStudents: 0,
    totalParents: 0,
    totalSessions: 0,
    completedSessions: 0,
    activeJobs: 0,
    completionRate: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [systemHealth, setSystemHealth] = useState({});
  const [revenueData, setRevenueData] = useState({});

  useEffect(() => {
    if (!user) return;

    // Calculate dashboard metrics
    const totalUsers = data.users.length;
    const totalTutors = data.users.filter(u => u.role === 'tutor').length;
    const totalStudents = data.users.filter(u => u.role === 'student').length;
    const totalParents = data.users.filter(u => u.role === 'parent').length;
    
    const totalSessions = data.sessions.length;
    const completedSessions = data.sessions.filter(s => s.status === 'completed').length;
    const activeJobs = data.jobs.filter(j => j.status === 'ACTIVE').length;
    
    const totalRevenue = data.packages.reduce((sum, pkg) => sum + (pkg.hours_used * pkg.rate), 0);
    const pendingRevenue = data.packages.reduce((sum, pkg) => sum + ((pkg.hours_purchased - pkg.hours_used) * pkg.rate), 0);
    
    // Recent activity (mock data)
    const mockRecentActivity = [
      {
        id: 1,
        type: 'session_completed',
        user: 'John Martinez',
        description: 'Completed Math session with Sophia Chen',
        timestamp: '2 hours ago',
        icon: CheckCircle,
        color: 'green'
      },
      {
        id: 2,
        type: 'new_user',
        user: 'Sarah Johnson',
        description: 'New tutor registration pending approval',
        timestamp: '4 hours ago',
        icon: UserPlus,
        color: 'blue'
      },
      {
        id: 3,
        type: 'payment_received',
        user: 'Michael Chen',
        description: 'Payment received for tutoring package',
        timestamp: '6 hours ago',
        icon: DollarSign,
        color: 'green'
      },
      {
        id: 4,
        type: 'session_missed',
        user: 'Emma Miller',
        description: 'Missed Biology session - follow up needed',
        timestamp: '8 hours ago',
        icon: AlertTriangle,
        color: 'red'
      }
    ];

    // Pending approvals (mock data)
    const mockPendingApprovals = [
      {
        id: 1,
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        role: 'tutor',
        subjects: ['Math', 'Science'],
        submittedAt: '2025-01-20T10:00:00Z'
      },
      {
        id: 2,
        name: 'David Wilson',
        email: 'david.wilson@example.com',
        role: 'tutor',
        subjects: ['English', 'History'],
        submittedAt: '2025-01-20T14:30:00Z'
      }
    ];

    // System health metrics
    const systemHealthData = {
      uptime: '99.9%',
      activeSessions: completedSessions,
      averageResponseTime: '120ms',
      errorRate: '0.1%',
      storageUsed: '2.3GB',
      lastBackup: '2 hours ago'
    };

    setDashboardData({
      totalUsers,
      totalTutors,
      totalStudents,
      totalParents,
      totalSessions,
      completedSessions,
      activeJobs,
      completionRate: totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0
    });

    setRecentActivity(mockRecentActivity);
    setPendingApprovals(mockPendingApprovals);
    setSystemHealth(systemHealthData);
    setRevenueData({
      totalRevenue,
      pendingRevenue,
      monthlyGrowth: 15.2
    });
  }, [user]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            System overview and management center
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.totalUsers}</p>
                <p className="text-xs text-gray-500">
                  {dashboardData.totalTutors} tutors, {dashboardData.totalStudents} students
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.activeJobs}</p>
                <p className="text-xs text-gray-500">
                  {dashboardData.completedSessions} completed this week
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Revenue</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(revenueData.totalRevenue)}</p>
                <p className="text-xs text-green-600">
                  +{revenueData.monthlyGrowth}% this month
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900">{(dashboardData.completionRate || 0).toFixed(1)}%</p>
                <p className="text-xs text-gray-500">
                  {dashboardData.completedSessions} of {dashboardData.totalSessions} sessions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Recent Activity
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentActivity.map(activity => (
                    <div key={activity.id} className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        activity.color === 'green' ? 'bg-green-100' :
                        activity.color === 'blue' ? 'bg-blue-100' :
                        activity.color === 'red' ? 'bg-red-100' : 'bg-gray-100'
                      }`}>
                        <activity.icon className={`h-5 w-5 ${
                          activity.color === 'green' ? 'text-green-600' :
                          activity.color === 'blue' ? 'text-blue-600' :
                          activity.color === 'red' ? 'text-red-600' : 'text-gray-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{activity.description}</p>
                        <p className="text-sm text-gray-600">{activity.user} • {activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* System Health */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  System Health
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-green-600">{systemHealth.uptime}</span>
                    </div>
                    <p className="text-sm text-gray-600">Uptime</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-blue-600">{systemHealth.averageResponseTime}</span>
                    </div>
                    <p className="text-sm text-gray-600">Avg Response</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-purple-600">{systemHealth.errorRate}</span>
                    </div>
                    <p className="text-sm text-gray-600">Error Rate</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-orange-600">{systemHealth.storageUsed}</span>
                    </div>
                    <p className="text-sm text-gray-600">Storage Used</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Pending Approvals */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <UserCheck className="h-5 w-5 mr-2" />
                  Pending Approvals
                </h2>
              </div>
              <div className="p-6">
                {pendingApprovals.length > 0 ? (
                  <div className="space-y-4">
                    {pendingApprovals.map(approval => (
                      <div key={approval.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-gray-900">{approval.name}</h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {approval.role}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{approval.email}</p>
                        <p className="text-sm text-gray-500 mb-3">
                          Subjects: {approval.subjects.join(', ')}
                        </p>
                        <div className="flex space-x-2">
                          <button className="flex-1 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                            Approve
                          </button>
                          <button className="flex-1 px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm">
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <UserCheck className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No pending approvals</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Quick Actions
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <UserPlus className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-blue-900">Add New User</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                    <Calendar className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-green-900">Schedule Session</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                    <BarChart3 className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-purple-900">Generate Report</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                    <MessageSquare className="h-5 w-5 text-orange-600 mr-3" />
                    <span className="text-orange-900">Send Announcement</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Revenue Overview */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Revenue Overview
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Revenue</span>
                    <span className="font-bold text-gray-900">{formatCurrency(revenueData.totalRevenue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Pending Revenue</span>
                    <span className="font-bold text-gray-900">{formatCurrency(revenueData.pendingRevenue)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Monthly Growth</span>
                    <span className="font-bold text-green-600">+{revenueData.monthlyGrowth}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
