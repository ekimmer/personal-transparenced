import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Users, 
  UserPlus, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  TrendingUp,
  BarChart3,
  Filter,
  Search,
  Plus,
  Edit,
  Eye,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react';

const CRM = () => {
  const { role, user } = useUser();
  const [activePipeline, setActivePipeline] = useState('students');
  const [students, setStudents] = useState([]);
  const [tutors, setTutors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockStudents = [
      {
        id: 1,
        name: "Sophia Chen",
        email: "sophia.chen@example.com",
        phone: "(555) 123-4567",
        grade: 10,
        subjects: ["Math", "Physics"],
        status: "new", // new, contacted, scheduled, active, inactive
        source: "Website",
        createdAt: "2025-01-15",
        lastContact: "2025-01-20",
        notes: "Interested in weekly math tutoring",
        parentName: "Michael Chen",
        parentEmail: "michael.chen@example.com"
      },
      {
        id: 2,
        name: "Noah Khan",
        email: "noah.khan@example.com",
        phone: "(555) 234-5678",
        grade: 11,
        subjects: ["Physics", "Chemistry"],
        status: "contacted",
        source: "Referral",
        createdAt: "2025-01-12",
        lastContact: "2025-01-18",
        notes: "Parent called, very interested",
        parentName: "Aisha Khan",
        parentEmail: "aisha.khan@example.com"
      },
      {
        id: 3,
        name: "Liam Diaz",
        email: "liam.diaz@example.com",
        phone: "(555) 345-6789",
        grade: 9,
        subjects: ["English", "History"],
        status: "scheduled",
        source: "Social Media",
        createdAt: "2025-01-10",
        lastContact: "2025-01-19",
        notes: "First session scheduled for next week",
        parentName: "Carlos Diaz",
        parentEmail: "carlos.diaz@example.com"
      },
      {
        id: 4,
        name: "Emma Miller",
        email: "emma.miller@example.com",
        phone: "(555) 456-7890",
        grade: 8,
        subjects: ["Biology", "Math"],
        status: "active",
        source: "Website",
        createdAt: "2025-01-08",
        lastContact: "2025-01-21",
        notes: "Regular weekly sessions, doing well",
        parentName: "Jenna Miller",
        parentEmail: "jenna.miller@example.com"
      }
    ];

    const mockTutors = [
      {
        id: 1,
        name: "John Martinez",
        email: "john.martinez@example.com",
        phone: "(555) 567-8901",
        subjects: ["Math", "Physics"],
        hourlyRate: 70,
        status: "new", // new, interviewed, approved, active, inactive
        experience: "5 years",
        education: "BS Mathematics",
        createdAt: "2025-01-16",
        lastContact: "2025-01-20",
        notes: "Strong background in STEM subjects",
        availability: "Weekdays 4-8 PM"
      },
      {
        id: 2,
        name: "Lena Park",
        email: "lena.park@example.com",
        phone: "(555) 678-9012",
        subjects: ["English", "History"],
        hourlyRate: 65,
        status: "interviewed",
        experience: "3 years",
        education: "MA English Literature",
        createdAt: "2025-01-14",
        lastContact: "2025-01-19",
        notes: "Interview went well, references checked",
        availability: "Weekends, some weekdays"
      },
      {
        id: 3,
        name: "Omar Hassan",
        email: "omar.hassan@example.com",
        phone: "(555) 789-0123",
        subjects: ["Chemistry", "Biology"],
        hourlyRate: 75,
        status: "approved",
        experience: "7 years",
        education: "PhD Chemistry",
        createdAt: "2025-01-12",
        lastContact: "2025-01-18",
        notes: "Ready to start, background check complete",
        availability: "Flexible schedule"
      },
      {
        id: 4,
        name: "Priya Raman",
        email: "priya.raman@example.com",
        phone: "(555) 890-1234",
        subjects: ["Computer Science", "Math"],
        hourlyRate: 80,
        status: "active",
        experience: "4 years",
        education: "MS Computer Science",
        createdAt: "2025-01-10",
        lastContact: "2025-01-21",
        notes: "Currently tutoring 3 students",
        availability: "Evenings and weekends"
      }
    ];

    setStudents(mockStudents);
    setTutors(mockTutors);
  }, []);

  const isAdmin = role === 'admin';

  const getCurrentData = () => {
    return activePipeline === 'students' ? students : tutors;
  };

  const getStatusColor = (status) => {
    const colors = {
      new: 'bg-blue-100 text-blue-800',
      contacted: 'bg-yellow-100 text-yellow-800',
      scheduled: 'bg-purple-100 text-purple-800',
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      interviewed: 'bg-orange-100 text-orange-800',
      approved: 'bg-green-100 text-green-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      new: UserPlus,
      contacted: Phone,
      scheduled: Calendar,
      active: CheckCircle,
      inactive: AlertCircle,
      interviewed: Eye,
      approved: CheckCircle
    };
    const Icon = icons[status] || Clock;
    return <Icon className="h-4 w-4" />;
  };

  const filteredData = getCurrentData().filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getPipelineStats = () => {
    const data = getCurrentData();
    const stats = {
      total: data.length,
      new: data.filter(item => item.status === 'new').length,
      active: data.filter(item => item.status === 'active').length,
      scheduled: data.filter(item => item.status === 'scheduled' || item.status === 'interviewed').length
    };
    return stats;
  };

  const handleStatusChange = (itemId, newStatus) => {
    if (activePipeline === 'students') {
      setStudents(students.map(student => 
        student.id === itemId ? { ...student, status: newStatus, lastContact: new Date().toISOString().split('T')[0] } : student
      ));
    } else {
      setTutors(tutors.map(tutor => 
        tutor.id === itemId ? { ...tutor, status: newStatus, lastContact: new Date().toISOString().split('T')[0] } : tutor
      ));
    }
  };

  const ItemCard = ({ item }) => {
    const isStudent = activePipeline === 'students';
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-600">{item.email}</p>
              <p className="text-sm text-gray-500">{item.phone}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${getStatusColor(item.status)}`}>
            {getStatusIcon(item.status)}
            <span className="ml-1 capitalize">{item.status}</span>
          </span>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          {isStudent ? (
            <>
              <p><strong>Grade:</strong> {item.grade}</p>
              <p><strong>Subjects:</strong> {item.subjects.join(', ')}</p>
              <p><strong>Parent:</strong> {item.parentName}</p>
            </>
          ) : (
            <>
              <p><strong>Subjects:</strong> {item.subjects.join(', ')}</p>
              <p><strong>Rate:</strong> ${item.hourlyRate}/hour</p>
              <p><strong>Experience:</strong> {item.experience}</p>
            </>
          )}
          <p><strong>Source:</strong> {item.source}</p>
          <p><strong>Last Contact:</strong> {item.lastContact}</p>
        </div>
        
        {item.notes && (
          <div className="mb-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-700">{item.notes}</p>
          </div>
        )}
        
        <div className="flex space-x-2">
          <button 
            onClick={() => setSelectedItem(item)}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center justify-center"
          >
            <Eye className="h-4 w-4 mr-1" />
            View Details
          </button>
          <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm flex items-center">
            <MessageSquare className="h-4 w-4" />
          </button>
          <button className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm flex items-center">
            <Phone className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const ItemModal = ({ item, onClose }) => {
    if (!item) return null;

    const isStudent = activePipeline === 'students';
    const statusOptions = isStudent 
      ? ['new', 'contacted', 'scheduled', 'active', 'inactive']
      : ['new', 'interviewed', 'approved', 'active', 'inactive'];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{item.name}</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="text-gray-900">{item.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="text-gray-900">{item.phone}</p>
                  </div>
                  {isStudent && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Parent Name</label>
                        <p className="text-gray-900">{item.parentName}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Parent Email</label>
                        <p className="text-gray-900">{item.parentEmail}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Academic/Professional Information */}
              <div>
                <h3 className="text-lg font-semibold mb-3">
                  {isStudent ? 'Academic Information' : 'Professional Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {isStudent ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Grade</label>
                        <p className="text-gray-900">{item.grade}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Subjects</label>
                        <p className="text-gray-900">{item.subjects.join(', ')}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Subjects</label>
                        <p className="text-gray-900">{item.subjects.join(', ')}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hourly Rate</label>
                        <p className="text-gray-900">${item.hourlyRate}/hour</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Experience</label>
                        <p className="text-gray-900">{item.experience}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Education</label>
                        <p className="text-gray-900">{item.education}</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Status and Timeline */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Status & Timeline</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Current Status</label>
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item.id, e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status} className="capitalize">
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Source</label>
                    <p className="text-gray-900">{item.source}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Created</label>
                    <p className="text-gray-900">{item.createdAt}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Last Contact</label>
                    <p className="text-gray-900">{item.lastContact}</p>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  value={item.notes}
                  onChange={(e) => {
                    // TODO: Update notes in database
                  }}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Add notes about this contact..."
                />
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </button>
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center justify-center">
                  <Phone className="h-4 w-4 mr-2" />
                  Schedule Call
                </button>
                <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 flex items-center justify-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Session
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const stats = getPipelineStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CRM Pipeline</h1>
          <p className="text-gray-600">
            Manage your student and tutor pipelines
          </p>
        </div>

        {/* Pipeline Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActivePipeline('students')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activePipeline === 'students'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="h-5 w-5 inline mr-2" />
                Students ({stats.total})
              </button>
              <button
                onClick={() => setActivePipeline('tutors')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activePipeline === 'tutors'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <UserPlus className="h-5 w-5 inline mr-2" />
                Tutors ({stats.total})
              </button>
            </nav>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <UserPlus className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">New</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.new}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.scheduled}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.active}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${activePipeline}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="scheduled">Scheduled</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {isAdmin && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add {activePipeline === 'students' ? 'Student' : 'Tutor'}
              </button>
            )}
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No {activePipeline} found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Item Modal */}
        {selectedItem && (
          <ItemModal 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default CRM;



