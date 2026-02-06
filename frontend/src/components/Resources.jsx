import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  BookOpen, 
  FileText, 
  Video, 
  CheckCircle, 
  Upload, 
  Download, 
  Search,
  Play,
  Clock,
  User,
  Calendar,
  Mail
} from 'lucide-react';

const Resources = () => {
  const { role, user } = useUser();
  const [activeTab, setActiveTab] = useState('handbooks');
  const [resources, setResources] = useState([]);
  const [completions, setCompletions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedResource, setSelectedResource] = useState(null);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockResources = [
      {
        id: 1,
        title: "Tutor Handbook",
        type: "handbook",
        description: "Complete guide for new tutors covering policies, procedures, and best practices",
        fileUrl: "/resources/tutor-handbook.pdf",
        videoUrl: "/resources/tutor-handbook-intro.mp4",
        audience: ["tutor"],
        uploadedBy: "admin",
        uploadedAt: "2025-01-15",
        estimatedTime: "45 minutes",
        tags: ["onboarding", "policies", "procedures"]
      },
      {
        id: 2,
        title: "TransparencED Guide",
        type: "guide",
        description: "Step-by-step guide to using the TransparencED platform effectively",
        fileUrl: "/resources/transparenced-guide.pdf",
        videoUrl: "/resources/transparenced-walkthrough.mp4",
        audience: ["tutor", "admin"],
        uploadedBy: "admin",
        uploadedAt: "2025-01-10",
        estimatedTime: "30 minutes",
        tags: ["platform", "tutorial", "features"]
      },
      {
        id: 3,
        title: "Email Communication Guide",
        type: "guide",
        description: "Essential email templates and communication best practices",
        fileUrl: "/resources/email-guide.pdf",
        videoUrl: "/resources/email-best-practices.mp4",
        audience: ["tutor", "admin"],
        uploadedBy: "admin",
        uploadedAt: "2025-01-12",
        estimatedTime: "20 minutes",
        tags: ["communication", "templates", "best-practices"]
      },
      {
        id: 4,
        title: "Health Card Guide",
        type: "guide",
        description: "Complete guide to health card management and tracking",
        fileUrl: "/resources/health-card-guide.pdf",
        videoUrl: "/resources/health-card-tutorial.mp4",
        audience: ["tutor"],
        uploadedBy: "admin",
        uploadedAt: "2025-01-08",
        estimatedTime: "25 minutes",
        tags: ["health", "tracking", "management"]
      }
    ];

    const mockCompletions = [
      { resourceId: 1, userId: user?.id, completedAt: "2025-01-20", status: "completed" },
      { resourceId: 2, userId: user?.id, completedAt: "2025-01-18", status: "completed" }
    ];

    setResources(mockResources);
    setCompletions(mockCompletions);
  }, [user]);

  const isAdmin = role === 'admin';
  const isTutor = role === 'tutor';

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || resource.type === filterType;
    const matchesAudience = resource.audience.includes(role) || isAdmin;
    
    return matchesSearch && matchesFilter && matchesAudience;
  });

  const handleResourceClick = (resource) => {
    setSelectedResource(resource);
  };

  const handleCompletion = (resourceId) => {
    // TODO: Implement with Supabase
    const newCompletion = {
      resourceId,
      userId: user?.id,
      completedAt: new Date().toISOString().split('T')[0],
      status: "completed"
    };
    setCompletions([...completions, newCompletion]);
  };

  const isResourceCompleted = (resourceId) => {
    return completions.some(comp => comp.resourceId === resourceId && comp.userId === user?.id);
  };

  const ResourceCard = ({ resource }) => {
    const completed = isResourceCompleted(resource.id);
    
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => handleResourceClick(resource)}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            {resource.type === 'handbook' && <BookOpen className="h-6 w-6 text-blue-600" />}
            {resource.type === 'guide' && <FileText className="h-6 w-6 text-green-600" />}
            {resource.type === 'video' && <Video className="h-6 w-6 text-purple-600" />}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
              <p className="text-sm text-gray-600">{resource.description}</p>
            </div>
          </div>
          {completed && <CheckCircle className="h-6 w-6 text-green-500" />}
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {resource.estimatedTime}
            </span>
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {resource.uploadedBy}
            </span>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {resource.uploadedAt}
            </span>
          </div>
          {!completed && isTutor && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleCompletion(resource.id);
              }}
              className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
            >
              Mark Complete
            </button>
          )}
        </div>
        
        <div className="mt-3 flex flex-wrap gap-2">
          {resource.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const ResourceModal = ({ resource, onClose }) => {
    if (!resource) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{resource.title}</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Video Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Play className="h-5 w-5 mr-2" />
                  Video Guide
                </h3>
                <div className="bg-gray-100 rounded-lg p-8 text-center">
                  <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Video: {resource.title}</p>
                  <p className="text-sm text-gray-500 mt-2">Duration: {resource.estimatedTime}</p>
                  <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Play Video
                  </button>
                </div>
              </div>
              
              {/* Document Section */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Reference Guide
                </h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">{resource.description}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Type:</strong> {resource.type}</p>
                    <p><strong>Estimated Time:</strong> {resource.estimatedTime}</p>
                    <p><strong>Uploaded:</strong> {resource.uploadedAt}</p>
                  </div>
                  <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Download Guide
                  </button>
                </div>
              </div>
            </div>
            
            {/* Completion Section */}
            {isTutor && !isResourceCompleted(resource.id) && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Complete This Resource</h4>
                <p className="text-blue-700 text-sm mb-4">
                  After reviewing the video and guide, mark this resource as completed.
                </p>
                <button 
                  onClick={() => {
                    handleCompletion(resource.id);
                    onClose();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Mark as Completed
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resources & Handbooks</h1>
          <p className="text-gray-600">
            Access training materials, guides, and documentation to help you succeed
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'handbooks', label: 'Handbooks', icon: BookOpen },
                { id: 'guides', label: 'Guides', icon: FileText },
                { id: 'videos', label: 'Videos', icon: Video },
                { id: 'templates', label: 'Templates', icon: Mail }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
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

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="handbook">Handbooks</option>
              <option value="guide">Guides</option>
              <option value="video">Videos</option>
            </select>
            {isAdmin && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                <Upload className="h-4 w-4 mr-2" />
                Upload Resource
              </button>
            )}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Resource Modal */}
        {selectedResource && (
          <ResourceModal 
            resource={selectedResource} 
            onClose={() => setSelectedResource(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default Resources;



