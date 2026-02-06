import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  MessageSquare,
  Star,
  Target,
  Award,
  FileText,
  Video,
  Users,
  Phone,
  Mail,
  CreditCard,
  BarChart3,
  User,
  GraduationCap
} from 'lucide-react';
import { data } from '../../data/fake_data';

const ParentDashboard = () => {
  const { user, role } = useUser();
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [studentProgress, setStudentProgress] = useState([]);
  const [messages, setMessages] = useState([]);
  const [billingInfo, setBillingInfo] = useState({
    totalSpent: 0,
    remainingHours: 0,
    nextBillingDate: '',
    monthlySpend: 0
  });
  const [children, setChildren] = useState([]);

  useEffect(() => {
    if (!user) return;

    // Get parent's children (students)
    const parentChildren = data.users.filter(u => u.parent_id === user.id);
    setChildren(parentChildren);

    // Get sessions for all children
    const childrenIds = parentChildren.map(child => child.id);
    const childrenSessions = data.sessions.filter(session => 
      childrenIds.includes(session.student_id)
    );

    // Upcoming sessions for children
    const upcoming = childrenSessions
      .filter(session => {
        const sessionDate = new Date(session.start_time);
        const now = new Date();
        const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        return sessionDate > now && sessionDate <= weekFromNow && session.status === 'scheduled';
      })
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
      .slice(0, 5);

    // Student progress data
    const progressData = parentChildren.map(child => {
      const childSessions = childrenSessions.filter(s => s.student_id === child.id);
      const completedSessions = childSessions.filter(s => s.status === 'completed').length;
      const totalSessions = childSessions.length;
      const completionRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;
      
      return {
        id: child.id,
        name: `${child.first_name} ${child.last_name}`,
        grade: child.grade_level,
        completedSessions,
        totalSessions,
        completionRate,
        averageScore: Math.floor(Math.random() * 20) + 80, // Mock score
        improvement: Math.floor(Math.random() * 15) + 5 // Mock improvement
      };
    });

    // Mock messages
    const mockMessages = [
      {
        id: 1,
        from: 'John Martinez',
        to: 'Sophia Chen',
        subject: 'Great progress in Math!',
        preview: 'Sophia showed excellent understanding of quadratic equations...',
        timestamp: '2 hours ago',
        unread: true
      },
      {
        id: 2,
        from: 'Lena Park',
        to: 'Liam Diaz',
        subject: 'English essay feedback',
        preview: 'Liam\'s essay structure has improved significantly...',
        timestamp: '1 day ago',
        unread: false
      }
    ];

    // Billing information
    const childrenPackages = data.packages.filter(pkg => 
      childrenIds.includes(pkg.student_id)
    );
    
    const totalSpent = childrenPackages.reduce((sum, pkg) => sum + (pkg.hours_used * pkg.rate), 0);
    const remainingHours = childrenPackages.reduce((sum, pkg) => sum + (pkg.hours_purchased - pkg.hours_used), 0);
    const nextBillingDate = '2025-02-15';

    setUpcomingSessions(upcoming);
    setStudentProgress(progressData);
    setMessages(mockMessages);
    setBillingInfo({
      totalSpent,
      remainingHours,
      nextBillingDate,
      monthlySpend: totalSpent * 0.3 // Mock monthly spend
    });
  }, [user]);

  const formatSessionTime = (startTime) => {
    const date = new Date(startTime);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTutorName = (tutorId) => {
    const tutor = data.users.find(u => u.id === tutorId);
    return tutor ? `${tutor.first_name} ${tutor.last_name}` : 'Unknown Tutor';
  };

  const getStudentName = (studentId) => {
    const student = data.users.find(u => u.id === studentId);
    return student ? `${student.first_name} ${student.last_name}` : 'Unknown Student';
  };

  const getSubjectForSession = (session) => {
    const job = data.jobs.find(j => j.id === session.job_id);
    return job ? job.subject : 'Unknown Subject';
  };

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
            Welcome back, {user?.first_name || 'Parent'}!
          </h1>
          <p className="text-gray-600">
            Monitor your children's progress and manage their tutoring
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Upcoming Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{upcomingSessions.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <GraduationCap className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Children</p>
                <p className="text-2xl font-bold text-gray-900">{children.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(billingInfo.totalSpent)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Remaining Hours</p>
                <p className="text-2xl font-bold text-gray-900">{billingInfo.remainingHours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Sessions */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Sessions
                </h2>
              </div>
              <div className="p-6">
                {upcomingSessions.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingSessions.map(session => (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Clock className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{getSubjectForSession(session)}</h3>
                            <p className="text-sm text-gray-600">
                              {getStudentName(session.student_id)} with {getTutorName(session.tutor_id)}
                            </p>
                            <p className="text-sm text-gray-500">{formatSessionTime(session.start_time)}</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                          View Details
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No upcoming sessions scheduled</p>
                  </div>
                )}
              </div>
            </div>

            {/* Student Progress */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Student Progress
                </h2>
              </div>
              <div className="p-6">
                {studentProgress.length > 0 ? (
                  <div className="space-y-6">
                    {studentProgress.map(student => (
                      <div key={student.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-medium text-gray-900">{student.name}</h3>
                            <p className="text-sm text-gray-600">Grade {student.grade}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-gray-900">{student.averageScore}%</p>
                            <p className="text-sm text-green-600">+{student.improvement}% improvement</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Sessions Completed</span>
                            <span className="font-medium">{student.completedSessions}/{student.totalSessions}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Completion Rate</span>
                            <span className="font-medium">{student.completionRate.toFixed(1)}%</span>
                          </div>
                        </div>
                        
                        <div className="mt-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${student.completionRate}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No student progress data available</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Messages */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Recent Messages
                </h2>
              </div>
              <div className="p-6">
                {messages.length > 0 ? (
                  <div className="space-y-4">
                    {messages.map(message => (
                      <div key={message.id} className={`p-3 rounded-lg ${message.unread ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-gray-50'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-gray-900">{message.from}</h3>
                          {message.unread && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{message.subject}</p>
                        <p className="text-sm text-gray-500 mb-2">{message.preview}</p>
                        <p className="text-xs text-gray-400">{message.timestamp}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <MessageSquare className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">No messages</p>
                  </div>
                )}
              </div>
            </div>

            {/* Billing Overview */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Billing Overview
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Spent</span>
                    <span className="font-bold text-gray-900">{formatCurrency(billingInfo.totalSpent)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Remaining Hours</span>
                    <span className="font-bold text-gray-900">{billingInfo.remainingHours}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Monthly Spend</span>
                    <span className="font-bold text-gray-900">{formatCurrency(billingInfo.monthlySpend)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Next Billing</span>
                    <span className="font-bold text-gray-900">{billingInfo.nextBillingDate}</span>
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  View Billing Details
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Quick Actions
                </h2>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full flex items-center p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <Calendar className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="text-blue-900">Schedule Session</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                    <MessageSquare className="h-5 w-5 text-green-600 mr-3" />
                    <span className="text-green-900">Message Tutor</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                    <BarChart3 className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-purple-900">View Reports</span>
                  </button>
                  <button className="w-full flex items-center p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                    <CreditCard className="h-5 w-5 text-orange-600 mr-3" />
                    <span className="text-orange-900">Manage Billing</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;