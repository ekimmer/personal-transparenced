import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Play, 
  Pause, 
  RotateCcw,
  Users,
  TrendingUp,
  BarChart3,
  Filter,
  Search,
  Plus,
  Edit,
  Eye,
  Video,
  FileText,
  MessageSquare,
  Phone
} from 'lucide-react';

const SessionTracking = () => {
  const { role, user } = useUser();
  const [sessions, setSessions] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [selectedSession, setSelectedSession] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState('sessions'); // sessions, jobs, analytics

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockSessions = [
      {
        id: 1,
        jobId: 1,
        studentId: "u-student-1",
        studentName: "Sophia Chen",
        tutorId: "u-tutor-1",
        tutorName: "John Martinez",
        subject: "Math",
        startTime: "2025-01-25T21:00:00Z",
        endTime: "2025-01-25T22:00:00Z",
        duration: 60,
        status: "scheduled", // scheduled, in_progress, completed, cancelled, missed
        location: "online",
        zoomMeetingId: "zoom-1001",
        notes: "Focus on quadratic equations",
        homework: "Complete worksheet problems 1-10",
        nextSession: "2025-02-01T21:00:00Z",
        recurring: true,
        cadence: 7 // days
      },
      {
        id: 2,
        jobId: 2,
        studentId: "u-student-2",
        studentName: "Noah Khan",
        tutorId: "u-tutor-1",
        tutorName: "John Martinez",
        subject: "Physics",
        startTime: "2025-01-24T20:00:00Z",
        endTime: "2025-01-24T21:00:00Z",
        duration: 60,
        status: "completed",
        location: "online",
        zoomMeetingId: "zoom-1002",
        notes: "Worked on kinematics problems, student showed good understanding",
        homework: "Practice problems 5-8 from textbook",
        nextSession: "2025-01-31T20:00:00Z",
        recurring: true,
        cadence: 7,
        completedAt: "2025-01-24T21:05:00Z"
      },
      {
        id: 3,
        jobId: 3,
        studentId: "u-student-3",
        studentName: "Liam Diaz",
        tutorId: "u-tutor-2",
        tutorName: "Lena Park",
        subject: "English",
        startTime: "2025-01-23T22:00:00Z",
        endTime: "2025-01-23T23:00:00Z",
        duration: 60,
        status: "completed",
        location: "online",
        zoomMeetingId: "zoom-1003",
        notes: "Essay structure review, thesis development",
        homework: "Write first draft of essay",
        nextSession: "2025-01-30T22:00:00Z",
        recurring: true,
        cadence: 7,
        completedAt: "2025-01-23T23:10:00Z"
      },
      {
        id: 4,
        jobId: 4,
        studentId: "u-student-4",
        studentName: "Emma Miller",
        tutorId: "u-tutor-3",
        tutorName: "Omar Hassan",
        subject: "Biology",
        startTime: "2025-01-22T21:30:00Z",
        endTime: "2025-01-22T22:30:00Z",
        duration: 60,
        status: "missed",
        location: "online",
        zoomMeetingId: "zoom-1004",
        notes: "Student no-show, need to reschedule",
        homework: null,
        nextSession: "2025-01-29T21:30:00Z",
        recurring: true,
        cadence: 7
      },
      {
        id: 5,
        jobId: 5,
        studentId: "u-student-5",
        studentName: "Olivia Alami",
        tutorId: "u-tutor-4",
        tutorName: "Priya Raman",
        subject: "Computer Science",
        startTime: "2025-01-21T20:00:00Z",
        endTime: "2025-01-21T21:30:00Z",
        duration: 90,
        status: "completed",
        location: "online",
        zoomMeetingId: "zoom-1005",
        notes: "Python functions and loops, student made good progress",
        homework: "Complete coding exercise 3",
        nextSession: "2025-01-28T20:00:00Z",
        recurring: true,
        cadence: 7,
        completedAt: "2025-01-21T21:35:00Z"
      }
    ];

    const mockJobs = [
      {
        id: 1,
        studentId: "u-student-1",
        studentName: "Sophia Chen",
        tutorId: "u-tutor-1",
        tutorName: "John Martinez",
        subject: "Math",
        status: "active", // active, paused, completed, cancelled
        startDate: "2025-01-15T00:00:00Z",
        plannedCadence: 7,
        totalSessions: 12,
        completedSessions: 8,
        nextSession: "2025-01-25T21:00:00Z",
        lastSession: "2025-01-18T21:00:00Z",
        averageRating: 4.5,
        progress: 67
      },
      {
        id: 2,
        studentId: "u-student-2",
        studentName: "Noah Khan",
        tutorId: "u-tutor-1",
        tutorName: "John Martinez",
        subject: "Physics",
        status: "active",
        startDate: "2025-01-10T00:00:00Z",
        plannedCadence: 7,
        totalSessions: 16,
        completedSessions: 10,
        nextSession: "2025-01-31T20:00:00Z",
        lastSession: "2025-01-24T20:00:00Z",
        averageRating: 4.2,
        progress: 63
      },
      {
        id: 3,
        studentId: "u-student-3",
        studentName: "Liam Diaz",
        tutorId: "u-tutor-2",
        tutorName: "Lena Park",
        subject: "English",
        status: "active",
        startDate: "2025-01-08T00:00:00Z",
        plannedCadence: 7,
        totalSessions: 20,
        completedSessions: 12,
        nextSession: "2025-01-30T22:00:00Z",
        lastSession: "2025-01-23T22:00:00Z",
        averageRating: 4.7,
        progress: 60
      },
      {
        id: 4,
        studentId: "u-student-4",
        studentName: "Emma Miller",
        tutorId: "u-tutor-3",
        tutorName: "Omar Hassan",
        subject: "Biology",
        status: "paused",
        startDate: "2025-01-05T00:00:00Z",
        plannedCadence: 7,
        totalSessions: 8,
        completedSessions: 3,
        nextSession: "2025-01-29T21:30:00Z",
        lastSession: "2025-01-15T21:30:00Z",
        averageRating: 3.8,
        progress: 38
      }
    ];

    setSessions(mockSessions);
    setJobs(mockJobs);
  }, []);

  const isAdmin = role === 'admin';
  const isTutor = role === 'tutor';

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      missed: 'bg-red-100 text-red-800',
      active: 'bg-green-100 text-green-800',
      paused: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      scheduled: Clock,
      in_progress: Play,
      completed: CheckCircle,
      cancelled: AlertCircle,
      missed: AlertCircle,
      active: CheckCircle,
      paused: Pause
    };
    const Icon = icons[status] || Clock;
    return <Icon className="h-4 w-4" />;
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || session.status === filterStatus;
    
    const matchesDate = filterDate === 'all' || (() => {
      const sessionDate = new Date(session.startTime);
      const now = new Date();
      switch (filterDate) {
        case 'today':
          return sessionDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return sessionDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return sessionDate >= monthAgo;
        default:
          return true;
      }
    })();

    const matchesRole = isAdmin || (isTutor && session.tutorId === user?.id);

    return matchesSearch && matchesStatus && matchesDate && matchesRole;
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || job.status === filterStatus;
    
    const matchesRole = isAdmin || (isTutor && job.tutorId === user?.id);

    return matchesSearch && matchesStatus && matchesRole;
  });

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getAnalytics = () => {
    const totalSessions = sessions.length;
    const completedSessions = sessions.filter(s => s.status === 'completed').length;
    const missedSessions = sessions.filter(s => s.status === 'missed').length;
    const completionRate = totalSessions > 0 ? (completedSessions / totalSessions * 100).toFixed(1) : 0;
    const averageRating = jobs.reduce((sum, job) => sum + job.averageRating, 0) / jobs.length || 0;
    
    return {
      totalSessions,
      completedSessions,
      missedSessions,
      completionRate,
      averageRating: averageRating.toFixed(1),
      activeJobs: jobs.filter(j => j.status === 'active').length
    };
  };

  const SessionCard = ({ session }) => {
    const isUpcoming = new Date(session.startTime) > new Date();
    const isPast = new Date(session.endTime) < new Date();
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => {
             setSelectedSession(session);
             setShowModal(true);
           }}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {session.studentName} - {session.subject}
            </h3>
            <p className="text-sm text-gray-600">with {session.tutorName}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(session.status)}`}>
            {getStatusIcon(session.status)}
            <span className="ml-1 capitalize">{session.status.replace('_', ' ')}</span>
          </span>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            {formatDateTime(session.startTime)}
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            {session.duration} minutes
          </div>
          <div className="flex items-center">
            <Video className="h-4 w-4 mr-2" />
            {session.location} • {session.zoomMeetingId}
          </div>
        </div>
        
        {session.notes && (
          <div className="mb-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-700 line-clamp-2">{session.notes}</p>
          </div>
        )}
        
        {session.recurring && (
          <div className="flex items-center text-sm text-blue-600">
            <RotateCcw className="h-4 w-4 mr-1" />
            Recurring every {session.cadence} days
          </div>
        )}
      </div>
    );
  };

  const JobCard = ({ job }) => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {job.studentName} - {job.subject}
            </h3>
            <p className="text-sm text-gray-600">with {job.tutorName}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(job.status)}`}>
            {getStatusIcon(job.status)}
            <span className="ml-1 capitalize">{job.status}</span>
          </span>
        </div>
        
        <div className="space-y-3 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium">{job.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full" 
              style={{ width: `${job.progress}%` }}
            ></div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Sessions:</span>
              <span className="ml-1 font-medium">{job.completedSessions}/{job.totalSessions}</span>
            </div>
            <div>
              <span className="text-gray-600">Rating:</span>
              <span className="ml-1 font-medium">{job.averageRating}/5</span>
            </div>
          </div>
          
          <div className="text-sm text-gray-600">
            <div>Next: {formatDate(job.nextSession)}</div>
            <div>Last: {formatDate(job.lastSession)}</div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
            View Sessions
          </button>
          <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm">
            <Edit className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const SessionModal = ({ session, onClose }) => {
    if (!session) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Session Details</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Session Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Student</label>
                  <p className="text-gray-900">{session.studentName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Tutor</label>
                  <p className="text-gray-900">{session.tutorName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Subject</label>
                  <p className="text-gray-900">{session.subject}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(session.status)}`}>
                    {session.status.replace('_', ' ')}
                  </span>
                </div>
              </div>

              {/* Time Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Start Time</label>
                  <p className="text-gray-900">{formatDateTime(session.startTime)}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Duration</label>
                  <p className="text-gray-900">{session.duration} minutes</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <p className="text-gray-900">{session.location}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Meeting ID</label>
                  <p className="text-gray-900">{session.zoomMeetingId}</p>
                </div>
              </div>

              {/* Notes */}
              {session.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <div className="p-3 bg-gray-50 rounded-md">
                    <p className="text-gray-900">{session.notes}</p>
                  </div>
                </div>
              )}

              {/* Homework */}
              {session.homework && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Homework</label>
                  <div className="p-3 bg-blue-50 rounded-md">
                    <p className="text-gray-900">{session.homework}</p>
                  </div>
                </div>
              )}

              {/* Next Session */}
              {session.nextSession && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Next Session</label>
                  <p className="text-gray-900">{formatDateTime(session.nextSession)}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center">
                  <Video className="h-4 w-4 mr-2" />
                  Join Meeting
                </button>
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center justify-center">
                  <FileText className="h-4 w-4 mr-2" />
                  Add Notes
                </button>
                <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const analytics = getAnalytics();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Session Tracking</h1>
          <p className="text-gray-600">
            Manage tutoring sessions, track progress, and monitor recurring cycles
          </p>
        </div>

        {/* View Mode Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'sessions', label: 'Sessions', icon: Calendar },
                { id: 'jobs', label: 'Jobs', icon: Users },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setViewMode(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    viewMode === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Sessions</p>
                <p className="text-2xl font-semibold text-gray-900">{analytics.totalSessions}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">{analytics.completedSessions}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-2xl font-semibold text-gray-900">{analytics.completionRate}%</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Jobs</p>
                <p className="text-2xl font-semibold text-gray-900">{analytics.activeJobs}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        {viewMode !== 'analytics' && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={`Search ${viewMode}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              <div>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="missed">Missed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                </select>
              </div>
              <div>
                <select
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Dates</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {viewMode === 'sessions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map(session => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        )}

        {viewMode === 'jobs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        {viewMode === 'analytics' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Sessions</span>
                  <span className="font-medium">{analytics.totalSessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-medium text-green-600">{analytics.completedSessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Missed</span>
                  <span className="font-medium text-red-600">{analytics.missedSessions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completion Rate</span>
                  <span className="font-medium">{analytics.completionRate}%</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Jobs</span>
                  <span className="font-medium">{analytics.activeJobs}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <span className="font-medium">{analytics.averageRating}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Jobs</span>
                  <span className="font-medium">{jobs.length}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {viewMode !== 'analytics' && (
          (viewMode === 'sessions' && filteredSessions.length === 0) ||
          (viewMode === 'jobs' && filteredJobs.length === 0)
        ) && (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No {viewMode} found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Session Modal */}
        {selectedSession && (
          <SessionModal 
            session={selectedSession} 
            onClose={() => setSelectedSession(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default SessionTracking;



