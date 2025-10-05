import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Mail, 
  FileText, 
  TrendingUp, 
  BarChart3, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Star,
  Copy,
  Download,
  Send,
  Eye,
  Edit,
  Plus,
  Search,
  Filter,
  Target,
  Users,
  MessageSquare,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

const EmailGuide = () => {
  const { role, user } = useUser();
  const [templates, setTemplates] = useState([]);
  const [activeTab, setActiveTab] = useState('templates');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [emailStats, setEmailStats] = useState({});

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockTemplates = [
      {
        id: 1,
        name: "Welcome Email - New Student",
        category: "onboarding",
        subject: "Welcome to TransparencED - Let's Get Started!",
        body: `Hi {{student_name}},

Welcome to TransparencED! We're excited to have you join our tutoring community.

Your first session with {{tutor_name}} is scheduled for {{session_date}} at {{session_time}}.

Here's what to expect:
- Session will be held online via Zoom
- Please have your materials ready
- We'll send a reminder 30 minutes before

If you have any questions, don't hesitate to reach out.

Best regards,
The TransparencED Team`,
        variables: ["student_name", "tutor_name", "session_date", "session_time"],
        successRate: 94.2,
        usageCount: 156,
        lastUsed: "2025-01-20T10:30:00Z",
        tags: ["welcome", "onboarding", "first-session"],
        isDefault: true,
        createdBy: "system",
        createdAt: "2025-01-01T00:00:00Z"
      },
      {
        id: 2,
        name: "Session Reminder",
        category: "reminders",
        subject: "Reminder: Your {{subject}} session is tomorrow",
        body: `Hi {{student_name}},

This is a friendly reminder that you have a {{subject}} session with {{tutor_name}} tomorrow at {{session_time}}.

Session Details:
- Date: {{session_date}}
- Time: {{session_time}}
- Duration: {{duration}} minutes
- Location: Online (Zoom)
- Meeting Link: {{zoom_link}}

Please ensure you have:
- Your homework completed
- Any questions ready
- A quiet study space

See you tomorrow!

Best,
{{tutor_name}}`,
        variables: ["student_name", "subject", "tutor_name", "session_time", "session_date", "duration", "zoom_link"],
        successRate: 89.7,
        usageCount: 423,
        lastUsed: "2025-01-20T14:30:00Z",
        tags: ["reminder", "session", "automated"],
        isDefault: true,
        createdBy: "system",
        createdAt: "2025-01-01T00:00:00Z"
      },
      {
        id: 3,
        name: "Progress Update - Parent",
        category: "progress",
        subject: "Progress Update: {{student_name}}'s {{subject}} Performance",
        body: `Hi {{parent_name}},

I wanted to share an update on {{student_name}}'s progress in {{subject}}.

Recent Achievements:
- {{achievement_1}}
- {{achievement_2}}
- {{achievement_3}}

Areas of Focus:
- {{focus_area_1}}
- {{focus_area_2}}

Next Steps:
- {{next_step_1}}
- {{next_step_2}}

Overall, {{student_name}} is making excellent progress. I'm confident they'll continue to improve with consistent practice.

Please let me know if you have any questions or concerns.

Best regards,
{{tutor_name}}`,
        variables: ["parent_name", "student_name", "subject", "achievement_1", "achievement_2", "achievement_3", "focus_area_1", "focus_area_2", "next_step_1", "next_step_2", "tutor_name"],
        successRate: 91.5,
        usageCount: 287,
        lastUsed: "2025-01-19T16:45:00Z",
        tags: ["progress", "parent", "update"],
        isDefault: true,
        createdBy: "system",
        createdAt: "2025-01-01T00:00:00Z"
      },
      {
        id: 4,
        name: "Follow-up - Missed Session",
        category: "follow-up",
        subject: "We missed you - Let's reschedule your {{subject}} session",
        body: `Hi {{student_name}},

I noticed you weren't able to make our {{subject}} session yesterday. No worries - these things happen!

I'd love to reschedule our session. Here are some available times:
- {{option_1}}
- {{option_2}}
- {{option_3}}

Please let me know which time works best for you, or if you'd prefer a different time.

If you're having any challenges or need to adjust your schedule, please don't hesitate to reach out. I'm here to help make this work for you.

Best regards,
{{tutor_name}}`,
        variables: ["student_name", "subject", "option_1", "option_2", "option_3", "tutor_name"],
        successRate: 87.3,
        usageCount: 89,
        lastUsed: "2025-01-18T11:20:00Z",
        tags: ["follow-up", "missed-session", "reschedule"],
        isDefault: true,
        createdBy: "system",
        createdAt: "2025-01-01T00:00:00Z"
      },
      {
        id: 5,
        name: "Custom Template - John Martinez",
        category: "custom",
        subject: "Weekly Check-in: {{student_name}}",
        body: `Hi {{student_name}},

Hope you're having a great week! I wanted to check in and see how you're feeling about {{subject}}.

How did the homework go this week? Any particular areas you'd like to focus on in our next session?

Looking forward to hearing from you!

Best,
John`,
        variables: ["student_name", "subject"],
        successRate: 78.9,
        usageCount: 23,
        lastUsed: "2025-01-17T09:15:00Z",
        tags: ["custom", "check-in", "personal"],
        isDefault: false,
        createdBy: "u-tutor-1",
        createdAt: "2025-01-10T00:00:00Z"
      }
    ];

    const mockStats = {
      totalEmails: 1247,
      successRate: 89.3,
      averageResponseTime: "2.4 hours",
      topPerformingTemplate: "Welcome Email - New Student",
      recentActivity: [
        { date: "2025-01-20", sent: 45, opened: 42, replied: 38 },
        { date: "2025-01-19", sent: 52, opened: 48, replied: 41 },
        { date: "2025-01-18", sent: 38, opened: 35, replied: 29 },
        { date: "2025-01-17", sent: 41, opened: 38, replied: 32 },
        { date: "2025-01-16", sent: 47, opened: 44, replied: 39 }
      ]
    };

    setTemplates(mockTemplates);
    setEmailStats(mockStats);
  }, []);

  const isAdmin = role === 'admin';
  const isTutor = role === 'tutor';

  const categories = [
    { id: 'all', label: 'All Categories' },
    { id: 'onboarding', label: 'Onboarding' },
    { id: 'reminders', label: 'Reminders' },
    { id: 'progress', label: 'Progress Updates' },
    { id: 'follow-up', label: 'Follow-up' },
    { id: 'custom', label: 'Custom Templates' }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      onboarding: 'bg-blue-100 text-blue-800',
      reminders: 'bg-yellow-100 text-yellow-800',
      progress: 'bg-green-100 text-green-800',
      'follow-up': 'bg-purple-100 text-purple-800',
      custom: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  const getSuccessRateColor = (rate) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    
    const matchesRole = isAdmin || template.isDefault || template.createdBy === user?.id;

    return matchesSearch && matchesCategory && matchesRole;
  });

  const handleTemplateClick = (template) => {
    setSelectedTemplate(template);
    setShowModal(true);
    setIsEditing(false);
  };

  const handleCopyTemplate = (template) => {
    // TODO: Implement copy functionality
    console.log('Copying template:', template.name);
  };

  const handleUseTemplate = (template) => {
    // TODO: Implement template usage tracking
    console.log('Using template:', template.name);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const TemplateCard = ({ template }) => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => handleTemplateClick(template)}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{template.name}</h3>
            <p className="text-sm text-gray-600 mb-3">{template.subject}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(template.category)}`}>
            {template.category}
          </span>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center justify-between">
            <span>Success Rate:</span>
            <span className={`font-medium ${getSuccessRateColor(template.successRate)}`}>
              {template.successRate}%
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>Usage Count:</span>
            <span className="font-medium">{template.usageCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Last Used:</span>
            <span className="font-medium">{formatDate(template.lastUsed)}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {template.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleUseTemplate(template);
            }}
            className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center justify-center"
          >
            <Send className="h-4 w-4 mr-1" />
            Use Template
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleCopyTemplate(template);
            }}
            className="px-3 py-2 bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 text-sm flex items-center"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  const TemplateModal = ({ template, onClose }) => {
    if (!template) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{template.name}</h2>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleUseTemplate(template)}
                  className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center"
                >
                  <Send className="h-4 w-4 mr-1" />
                  Use Template
                </button>
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Template Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Category</label>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(template.category)}`}>
                    {template.category}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Success Rate</label>
                  <span className={`text-lg font-semibold ${getSuccessRateColor(template.successRate)}`}>
                    {template.successRate}%
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Usage Count</label>
                  <span className="text-lg font-semibold text-gray-900">{template.usageCount}</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Last Used</label>
                  <span className="text-lg font-semibold text-gray-900">{formatDate(template.lastUsed)}</span>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <div className="p-3 bg-gray-50 rounded-md">
                  <p className="text-gray-900">{template.subject}</p>
                </div>
              </div>

              {/* Body */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Body</label>
                <div className="p-4 bg-gray-50 rounded-md">
                  <pre className="text-gray-900 whitespace-pre-wrap font-sans">{template.body}</pre>
                </div>
              </div>

              {/* Variables */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Available Variables</label>
                <div className="flex flex-wrap gap-2">
                  {template.variables.map(variable => (
                    <span key={variable} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {`{{${variable}}}`}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {template.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                <button 
                  onClick={() => handleUseTemplate(template)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Use This Template
                </button>
                <button 
                  onClick={() => handleCopyTemplate(template)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </button>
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Guide & Templates</h1>
          <p className="text-gray-600">
            Access proven email templates and track communication success rates
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'templates', label: 'Templates', icon: FileText },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                { id: 'essentials', label: 'Essentials', icon: Target }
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

        {/* Stats */}
        {activeTab === 'templates' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Templates</p>
                  <p className="text-2xl font-semibold text-gray-900">{templates.length}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Success Rate</p>
                  <p className="text-2xl font-semibold text-gray-900">{emailStats.successRate}%</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Send className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Emails Sent</p>
                  <p className="text-2xl font-semibold text-gray-900">{emailStats.totalEmails}</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
                  <p className="text-2xl font-semibold text-gray-900">{emailStats.averageResponseTime}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {activeTab === 'templates' && (
          <>
            {/* Filters and Search */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search templates..."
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
                  {isTutor && (
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Template
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map(template => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>

            {/* Empty State */}
            {filteredTemplates.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {emailStats.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                      <span className="font-medium">{activity.date}</span>
                      <div className="flex space-x-4 text-sm text-gray-600">
                        <span>Sent: {activity.sent}</span>
                        <span>Opened: {activity.opened}</span>
                        <span>Replied: {activity.replied}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Template</h3>
                <div className="text-center">
                  <Star className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{emailStats.topPerformingTemplate}</h4>
                  <p className="text-gray-600">Highest success rate and usage</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'essentials' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Best Practices</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                    Do's
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Use clear, descriptive subject lines</li>
                    <li>• Personalize with student/parent names</li>
                    <li>• Keep messages concise and focused</li>
                    <li>• Include clear call-to-actions</li>
                    <li>• Use professional but friendly tone</li>
                    <li>• Include relevant details (time, date, location)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                    <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                    Don'ts
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Don't use all caps or excessive punctuation</li>
                    <li>• Avoid generic, impersonal messages</li>
                    <li>• Don't send emails without clear purpose</li>
                    <li>• Avoid jargon or overly technical language</li>
                    <li>• Don't forget to proofread before sending</li>
                    <li>• Avoid sending too many emails in short time</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Template Modal */}
        {selectedTemplate && (
          <TemplateModal 
            template={selectedTemplate} 
            onClose={() => setSelectedTemplate(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default EmailGuide;



