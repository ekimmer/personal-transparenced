import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Play,
  Download,
  MessageSquare,
  Star,
  Target,
  Award,
  FileText,
  Video,
  Users
} from 'lucide-react';
import { data } from '../../data/fake_data';

const StudentDashboard = () => {
  const { user, role } = useUser();
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [recentSessions, setRecentSessions] = useState([]);
  const [progressData, setProgressData] = useState({
    completedSessions: 0,
    totalSessions: 0,
    completionRate: 0,
    averageScore: 0,
    improvementRate: 0
  });
  const [assignments, setAssignments] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    if (!user) return;

    // Get student's jobs and sessions
    const studentJobs = data.jobs.filter(job => job.student_id === user.id);
    const studentSessions = data.sessions.filter(session => session.student_id === user.id);
    
    // Upcoming sessions (next 7 days)
    const upcoming = studentSessions
      .filter(session => {
        const sessionDate = new Date(session.start_time);
        const now = new Date();
        const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        return sessionDate > now && sessionDate <= weekFromNow && session.status === 'scheduled';
      })
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
      .slice(0, 3);

    // Recent completed sessions
    const recent = studentSessions
      .filter(session => session.status === 'completed')
      .sort((a, b) => new Date(b.start_time) - new Date(a.start_time))
      .slice(0, 3);

    // Progress data
    const completedSessions = studentSessions.filter(s => s.status === 'completed').length;
    const totalSessions = studentSessions.length;
    const completionRate = totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0;

    // Mock assignments from session reviews
    const mockAssignments = [
      {
        id: 1,
        title: "Algebra II Worksheet",
        subject: "Math",
        dueDate: "2025-01-25",
        status: "pending",
        description: "Complete factoring problems 1-15"
      },
      {
        id: 2,
        title: "Physics Kinematics Problems",
        subject: "Physics", 
        dueDate: "2025-01-26",
        status: "completed",
        description: "Practice problems 4-6"
      }
    ];

    // Mock resources
    const mockResources = [
      {
        id: 1,
        title: "Algebra II Study Guide",
        type: "guide",
        subject: "Math",
        url: "/resources/algebra-guide.pdf"
      },
      {
        id: 2,
        title: "Physics Formula Sheet",
        type: "reference",
        subject: "Physics",
        url: "/resources/physics-formulas.pdf"
      }
    ];

    setUpcomingSessions(upcoming);
    setRecentSessions(recent);
    setProgressData({
      completedSessions,
      totalSessions,
      completionRate,
      averageScore: 87,
      improvementRate: 12
    });
    setAssignments(mockAssignments);
    setResources(mockResources);
  }, [user]);

  const formatSessionTime = (startTime) => {
    const date = new Date(startTime);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTutorName = (tutorId) => {
    const tutor = data.users.find(u => u.id === tutorId);
    return tutor ? `${tutor.first_name} ${tutor.last_name}` : 'Unknown Tutor';
  };

  const getSubjectForSession = (session) => {
    const job = data.jobs.find(j => j.id === session.job_id);
    return job ? job.subject : 'Unknown Subject';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.first_name || 'Student'}!
          </h1>
          <p className="text-gray-600">
            Track your progress and stay on top of your learning goals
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
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{progressData.completedSessions}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-2xl font-bold text-gray-900">{progressData.averageScore}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Improvement</p>
                <p className="text-2xl font-bold text-gray-900">+{progressData.improvementRate}%</p>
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
                            <p className="text-sm text-gray-600">with {getTutorName(session.tutor_id)}</p>
                            <p className="text-sm text-gray-500">{formatSessionTime(session.start_time)}</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                          Join Session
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

            {/* Recent Sessions */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Recent Sessions
                </h2>
              </div>
              <div className="p-6">
                {recentSessions.length > 0 ? (
                  <div className="space-y-4">
                    {recentSessions.map(session => (
                      <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{getSubjectForSession(session)}</h3>
                            <p className="text-sm text-gray-600">with {getTutorName(session.tutor_id)}</p>
                            <p className="text-sm text-gray-500">{formatSessionTime(session.start_time)}</p>
                            {session.notes && (
                              <p className="text-sm text-gray-500 mt-1">{session.notes}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                            <Play className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600">
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No recent sessions</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Assignments */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Assignments
                </h2>
              </div>
              <div className="p-6">
                {assignments.length > 0 ? (
                  <div className="space-y-3">
                    {assignments.map(assignment => (
                      <div key={assignment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h3 className="font-medium text-gray-900">{assignment.title}</h3>
                          <p className="text-sm text-gray-600">{assignment.subject}</p>
                          <p className="text-sm text-gray-500">Due: {assignment.dueDate}</p>
                        </div>
                        <div className="flex items-center">
                          {assignment.status === 'completed' ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <AlertCircle className="h-5 w-5 text-orange-500" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">No assignments</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Resources */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Quick Resources
                </h2>
              </div>
              <div className="p-6">
                {resources.length > 0 ? (
                  <div className="space-y-3">
                    {resources.map(resource => (
                      <div key={resource.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {resource.type === 'guide' ? (
                            <FileText className="h-5 w-5 text-blue-600" />
                          ) : (
                            <Video className="h-5 w-5 text-purple-600" />
                          )}
                          <div>
                            <h3 className="font-medium text-gray-900">{resource.title}</h3>
                            <p className="text-sm text-gray-600">{resource.subject}</p>
                          </div>
                        </div>
                        <button className="p-2 text-gray-400 hover:text-gray-600">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">No resources available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Chart Placeholder */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Progress Overview
                </h2>
              </div>
              <div className="p-6">
                <div className="text-center py-8">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">{(progressData.completionRate || 0).toFixed(0)}%</span>
                  </div>
                  <p className="text-gray-600">Session Completion Rate</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Completed</span>
                      <span>{progressData.completedSessions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total</span>
                      <span>{progressData.totalSessions}</span>
                    </div>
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

export default StudentDashboard;