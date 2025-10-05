import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Play, 
  CheckCircle, 
  Clock, 
  User, 
  BookOpen, 
  Video, 
  FileText, 
  ArrowRight,
  ArrowLeft,
  Home,
  Search,
  Filter,
  Star,
  Download,
  Share2,
  Bookmark,
  Award,
  Target,
  Zap,
  Users,
  Calendar,
  MessageSquare,
  BarChart3,
  Settings
} from 'lucide-react';

const TransparencEDGuide = () => {
  const { role, user } = useUser();
  const [modules, setModules] = useState([]);
  const [activeModule, setActiveModule] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockModules = [
      {
        id: 1,
        title: "Getting Started with TransparencED",
        description: "Complete introduction to the platform for new users",
        category: "onboarding",
        difficulty: "beginner",
        estimatedTime: "45 minutes",
        totalSteps: 8,
        completedSteps: 0,
        isCompleted: false,
        thumbnail: "/images/guide-getting-started.jpg",
        videoUrl: "/videos/getting-started-intro.mp4",
        steps: [
          {
            id: 1,
            title: "Welcome to TransparencED",
            description: "Learn about the platform and its key features",
            type: "video",
            duration: "5 minutes",
            content: "Welcome to TransparencED! This platform is designed to make tutoring more transparent, efficient, and effective.",
            videoUrl: "/videos/welcome-intro.mp4",
            resources: [
              { name: "Platform Overview PDF", url: "/resources/platform-overview.pdf" },
              { name: "Feature Checklist", url: "/resources/feature-checklist.pdf" }
            ]
          },
          {
            id: 2,
            title: "Setting Up Your Profile",
            description: "Complete your profile with essential information",
            type: "interactive",
            duration: "8 minutes",
            content: "Your profile is your professional identity on the platform. Let's set it up properly.",
            tasks: [
              "Upload a professional photo",
              "Complete your bio",
              "Add your subjects and expertise",
              "Set your availability"
            ],
            resources: [
              { name: "Profile Setup Guide", url: "/resources/profile-setup.pdf" }
            ]
          },
          {
            id: 3,
            title: "Understanding the Dashboard",
            description: "Navigate your main dashboard and understand key metrics",
            type: "video",
            duration: "10 minutes",
            content: "The dashboard is your command center. Learn how to read and use the key metrics.",
            videoUrl: "/videos/dashboard-tour.mp4",
            resources: [
              { name: "Dashboard Reference", url: "/resources/dashboard-reference.pdf" }
            ]
          },
          {
            id: 4,
            title: "Managing Your Calendar",
            description: "Set up and manage your tutoring schedule",
            type: "interactive",
            duration: "12 minutes",
            content: "Effective calendar management is crucial for successful tutoring.",
            tasks: [
              "Set your working hours",
              "Block unavailable times",
              "Set up recurring sessions",
              "Configure session reminders"
            ],
            resources: [
              { name: "Calendar Best Practices", url: "/resources/calendar-best-practices.pdf" }
            ]
          },
          {
            id: 5,
            title: "Student Communication",
            description: "Learn effective communication strategies with students and parents",
            type: "video",
            duration: "15 minutes",
            content: "Communication is key to successful tutoring relationships.",
            videoUrl: "/videos/communication-strategies.mp4",
            resources: [
              { name: "Communication Templates", url: "/resources/communication-templates.pdf" },
              { name: "Parent Communication Guide", url: "/resources/parent-communication.pdf" }
            ]
          },
          {
            id: 6,
            title: "Session Management",
            description: "Conduct and track tutoring sessions effectively",
            type: "interactive",
            duration: "10 minutes",
            content: "Learn how to manage sessions from start to finish.",
            tasks: [
              "Start a session",
              "Take session notes",
              "Assign homework",
              "Schedule follow-ups"
            ],
            resources: [
              { name: "Session Checklist", url: "/resources/session-checklist.pdf" }
            ]
          },
          {
            id: 7,
            title: "Progress Tracking",
            description: "Monitor and report student progress",
            type: "video",
            duration: "8 minutes",
            content: "Track student progress and generate meaningful reports.",
            videoUrl: "/videos/progress-tracking.mp4",
            resources: [
              { name: "Progress Report Templates", url: "/resources/progress-reports.pdf" }
            ]
          },
          {
            id: 8,
            title: "Platform Tips & Tricks",
            description: "Advanced features and productivity tips",
            type: "video",
            duration: "7 minutes",
            content: "Discover advanced features to maximize your productivity.",
            videoUrl: "/videos/tips-tricks.mp4",
            resources: [
              { name: "Advanced Features Guide", url: "/resources/advanced-features.pdf" }
            ]
          }
        ],
        prerequisites: [],
        tags: ["onboarding", "basics", "essential"],
        createdAt: "2025-01-01T00:00:00Z",
        updatedAt: "2025-01-15T00:00:00Z"
      },
      {
        id: 2,
        title: "Advanced Session Techniques",
        description: "Master advanced tutoring techniques and methodologies",
        category: "teaching",
        difficulty: "intermediate",
        estimatedTime: "60 minutes",
        totalSteps: 6,
        completedSteps: 0,
        isCompleted: false,
        thumbnail: "/images/guide-advanced-techniques.jpg",
        videoUrl: "/videos/advanced-techniques-intro.mp4",
        steps: [
          {
            id: 1,
            title: "Adaptive Teaching Methods",
            description: "Learn to adapt your teaching style to different learning types",
            type: "video",
            duration: "12 minutes",
            content: "Every student learns differently. Master adaptive teaching techniques.",
            videoUrl: "/videos/adaptive-teaching.mp4",
            resources: [
              { name: "Learning Styles Assessment", url: "/resources/learning-styles.pdf" }
            ]
          },
          {
            id: 2,
            title: "Engagement Strategies",
            description: "Keep students engaged and motivated throughout sessions",
            type: "interactive",
            duration: "15 minutes",
            content: "Engagement is crucial for effective learning.",
            tasks: [
              "Identify engagement techniques",
              "Practice interactive methods",
              "Create engaging activities",
              "Handle difficult situations"
            ],
            resources: [
              { name: "Engagement Toolkit", url: "/resources/engagement-toolkit.pdf" }
            ]
          },
          {
            id: 3,
            title: "Assessment Techniques",
            description: "Effectively assess student understanding and progress",
            type: "video",
            duration: "10 minutes",
            content: "Learn various assessment techniques to gauge student progress.",
            videoUrl: "/videos/assessment-techniques.mp4",
            resources: [
              { name: "Assessment Methods Guide", url: "/resources/assessment-methods.pdf" }
            ]
          },
          {
            id: 4,
            title: "Technology Integration",
            description: "Use technology effectively in your tutoring sessions",
            type: "interactive",
            duration: "18 minutes",
            content: "Technology can enhance your tutoring effectiveness.",
            tasks: [
              "Explore digital tools",
              "Set up virtual whiteboards",
              "Use screen sharing effectively",
              "Integrate educational apps"
            ],
            resources: [
              { name: "Tech Tools Guide", url: "/resources/tech-tools.pdf" }
            ]
          },
          {
            id: 5,
            title: "Parent Collaboration",
            description: "Work effectively with parents to support student success",
            type: "video",
            duration: "12 minutes",
            content: "Parents are key partners in student success.",
            videoUrl: "/videos/parent-collaboration.mp4",
            resources: [
              { name: "Parent Partnership Guide", url: "/resources/parent-partnership.pdf" }
            ]
          },
          {
            id: 6,
            title: "Continuous Improvement",
            description: "Reflect on and improve your tutoring practice",
            type: "interactive",
            duration: "8 minutes",
            content: "Continuous improvement is essential for growth.",
            tasks: [
              "Set professional goals",
              "Seek feedback",
              "Track your progress",
              "Plan for development"
            ],
            resources: [
              { name: "Professional Development Plan", url: "/resources/professional-development.pdf" }
            ]
          }
        ],
        prerequisites: [1],
        tags: ["teaching", "advanced", "methodology"],
        createdAt: "2025-01-05T00:00:00Z",
        updatedAt: "2025-01-15T00:00:00Z"
      },
      {
        id: 3,
        title: "Business Growth & Marketing",
        description: "Grow your tutoring business and attract more students",
        category: "business",
        difficulty: "intermediate",
        estimatedTime: "40 minutes",
        totalSteps: 5,
        completedSteps: 0,
        isCompleted: false,
        thumbnail: "/images/guide-business-growth.jpg",
        videoUrl: "/videos/business-growth-intro.mp4",
        steps: [
          {
            id: 1,
            title: "Building Your Brand",
            description: "Create a strong personal brand as a tutor",
            type: "video",
            duration: "10 minutes",
            content: "Your personal brand is crucial for attracting students.",
            videoUrl: "/videos/building-brand.mp4",
            resources: [
              { name: "Brand Building Checklist", url: "/resources/brand-building.pdf" }
            ]
          },
          {
            id: 2,
            title: "Marketing Strategies",
            description: "Effective marketing strategies for tutors",
            type: "interactive",
            duration: "12 minutes",
            content: "Learn proven marketing strategies for tutors.",
            tasks: [
              "Define your target market",
              "Create marketing materials",
              "Set up social media presence",
              "Develop referral programs"
            ],
            resources: [
              { name: "Marketing Toolkit", url: "/resources/marketing-toolkit.pdf" }
            ]
          },
          {
            id: 3,
            title: "Pricing Strategies",
            description: "Set competitive and profitable pricing",
            type: "video",
            duration: "8 minutes",
            content: "Pricing is a critical aspect of your business.",
            videoUrl: "/videos/pricing-strategies.mp4",
            resources: [
              { name: "Pricing Calculator", url: "/resources/pricing-calculator.xlsx" }
            ]
          },
          {
            id: 4,
            title: "Client Retention",
            description: "Keep students and parents happy and engaged",
            type: "interactive",
            duration: "10 minutes",
            content: "Retention is more cost-effective than acquisition.",
            tasks: [
              "Implement feedback systems",
              "Create loyalty programs",
              "Provide exceptional service",
              "Build long-term relationships"
            ],
            resources: [
              { name: "Retention Strategies", url: "/resources/retention-strategies.pdf" }
            ]
          },
          {
            id: 5,
            title: "Scaling Your Business",
            description: "Plan for growth and expansion",
            type: "video",
            duration: "10 minutes",
            content: "Plan strategically for business growth.",
            videoUrl: "/videos/scaling-business.mp4",
            resources: [
              { name: "Growth Planning Template", url: "/resources/growth-planning.pdf" }
            ]
          }
        ],
        prerequisites: [1, 2],
        tags: ["business", "marketing", "growth"],
        createdAt: "2025-01-10T00:00:00Z",
        updatedAt: "2025-01-15T00:00:00Z"
      }
    ];

    setModules(mockModules);
  }, []);

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'onboarding', label: 'Onboarding' },
    { id: 'teaching', label: 'Teaching' },
    { id: 'business', label: 'Business' },
    { id: 'platform', label: 'Platform Features' }
  ];

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: 'bg-green-100 text-green-800',
      intermediate: 'bg-yellow-100 text-yellow-800',
      advanced: 'bg-red-100 text-red-800'
    };
    return colors[difficulty] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryColor = (category) => {
    const colors = {
      onboarding: 'bg-blue-100 text-blue-800',
      teaching: 'bg-green-100 text-green-800',
      business: 'bg-purple-100 text-purple-800',
      platform: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const filteredModules = modules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         module.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = filterCategory === 'all' || module.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const handleModuleClick = (module) => {
    setActiveModule(module);
    setCurrentStep(0);
    setShowModal(true);
  };

  const handleStepComplete = (moduleId, stepId) => {
    const stepKey = `${moduleId}-${stepId}`;
    if (!completedSteps.includes(stepKey)) {
      setCompletedSteps([...completedSteps, stepKey]);
    }
  };

  const handleNextStep = () => {
    if (activeModule && currentStep < activeModule.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const ModuleCard = ({ module }) => {
    const progress = (module.completedSteps / module.totalSteps) * 100;
    
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => handleModuleClick(module)}>
        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
          <Play className="h-16 w-16 text-white" />
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{module.description}</p>
            </div>
            <div className="flex flex-col space-y-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                {module.difficulty}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(module.category)}`}>
                {module.category}
              </span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {module.estimatedTime}
              </span>
              <span className="flex items-center">
                <BookOpen className="h-4 w-4 mr-1" />
                {module.totalSteps} steps
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium">{module.completedSteps}/{module.totalSteps}</span>
            </div>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2">
            {module.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const ModuleModal = ({ module, onClose }) => {
    if (!module) return null;

    const currentStepData = module.steps[currentStep];
    const isStepCompleted = completedSteps.includes(`${module.id}-${currentStepData.id}`);
    const progress = ((currentStep + 1) / module.steps.length) * 100;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{module.title}</h2>
                <p className="text-gray-600">{module.description}</p>
              </div>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Step {currentStep + 1} of {module.steps.length}
                </span>
                <span className="text-sm text-gray-500">{Math.round(progress)}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Sidebar - Steps */}
              <div className="lg:col-span-1">
                <h3 className="font-semibold text-gray-900 mb-4">Steps</h3>
                <div className="space-y-2">
                  {module.steps.map((step, index) => (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(index)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        index === currentStep
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">Step {index + 1}</span>
                        {completedSteps.includes(`${module.id}-${step.id}`) && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{step.title}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{currentStepData.title}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{currentStepData.duration}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        currentStepData.type === 'video' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {currentStepData.type}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6">{currentStepData.description}</p>
                  
                  {/* Video Player */}
                  {currentStepData.type === 'video' && currentStepData.videoUrl && (
                    <div className="mb-6">
                      <div className="bg-black rounded-lg aspect-video flex items-center justify-center">
                        <Play className="h-16 w-16 text-white" />
                      </div>
                    </div>
                  )}
                  
                  {/* Interactive Content */}
                  {currentStepData.type === 'interactive' && currentStepData.tasks && (
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-3">Tasks to Complete:</h4>
                      <div className="space-y-2">
                        {currentStepData.tasks.map((task, index) => (
                          <div key={index} className="flex items-center p-3 bg-white rounded border">
                            <input type="checkbox" className="mr-3" />
                            <span className="text-gray-700">{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="mb-6">
                    <div className="prose max-w-none">
                      <p className="text-gray-700">{currentStepData.content}</p>
                    </div>
                  </div>
                  
                  {/* Resources */}
                  {currentStepData.resources && currentStepData.resources.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-medium text-gray-900 mb-3">Resources</h4>
                      <div className="space-y-2">
                        {currentStepData.resources.map((resource, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white rounded border">
                            <div className="flex items-center">
                              <FileText className="h-4 w-4 text-gray-400 mr-2" />
                              <span className="text-gray-700">{resource.name}</span>
                            </div>
                            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                              Download
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <button 
                      onClick={handlePrevStep}
                      disabled={currentStep === 0}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      <ArrowLeft className="h-4 w-4 mr-2" />
                      Previous
                    </button>
                    
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center">
                        <Bookmark className="h-4 w-4 mr-2" />
                        Bookmark
                      </button>
                      <button 
                        onClick={() => handleStepComplete(module.id, currentStepData.id)}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </button>
                    </div>
                    
                    <button 
                      onClick={handleNextStep}
                      disabled={currentStep === module.steps.length - 1}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      Next
                      <ArrowRight className="h-4 w-4 ml-2" />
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">TransparencED Guide</h1>
          <p className="text-gray-600">
            Step-by-step video guides and interactive modules to master the platform
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Modules</p>
                <p className="text-2xl font-semibold text-gray-900">{modules.length}</p>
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
                <p className="text-2xl font-semibold text-gray-900">
                  {modules.filter(m => m.isCompleted).length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Video className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Video Hours</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {modules.reduce((total, module) => {
                    const hours = module.steps
                      .filter(step => step.type === 'video')
                      .reduce((sum, step) => sum + parseInt(step.duration), 0);
                    return total + hours;
                  }, 0)} min
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Award className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Certificates</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {modules.filter(m => m.isCompleted).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search modules..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>{category.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map(module => (
            <ModuleCard key={module.id} module={module} />
          ))}
        </div>

        {/* Empty State */}
        {filteredModules.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No modules found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Module Modal */}
        {activeModule && (
          <ModuleModal 
            module={activeModule} 
            onClose={() => {
              setActiveModule(null);
              setShowModal(false);
              setCurrentStep(0);
            }} 
          />
        )}
      </div>
    </div>
  );
};

export default TransparencEDGuide;



