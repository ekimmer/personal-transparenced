import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  Inbox, 
  Sent, 
  Draft, 
  Archive, 
  Trash2,
  Search,
  Filter,
  Plus,
  Eye,
  Reply,
  Forward,
  Star,
  StarOff,
  Paperclip,
  Calendar,
  Clock,
  User,
  Users,
  Bell,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const CommunicationPlatform = () => {
  const { role, user } = useUser();
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('inbox');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isComposing, setIsComposing] = useState(false);
  const [composeData, setComposeData] = useState({
    to: '',
    subject: '',
    body: '',
    type: 'email',
    priority: 'normal'
  });

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockMessages = [
      {
        id: 1,
        from: "alice.admin@example.com",
        fromName: "Alice Nguyen",
        to: "john.martinez@example.com",
        toName: "John Martinez",
        subject: "Weekly Session Report Due",
        body: "Hi John,\n\nPlease submit your weekly session reports by Friday. This helps us track student progress and identify any areas that need attention.\n\nThanks,\nAlice",
        type: "email", // email, notification, system
        priority: "normal", // low, normal, high, urgent
        status: "unread", // unread, read, replied, forwarded
        sentAt: "2025-01-20T10:30:00Z",
        readAt: null,
        attachments: [],
        tags: ["report", "deadline"],
        isStarred: false,
        isArchived: false
      },
      {
        id: 2,
        from: "system@transparenced.com",
        fromName: "System",
        to: "john.martinez@example.com",
        toName: "John Martinez",
        subject: "Session Reminder: Sophia Chen - Math",
        body: "You have a session with Sophia Chen in 30 minutes.\n\nSubject: Math\nTime: 3:00 PM - 4:00 PM\nLocation: Online (Zoom)\n\nMeeting Link: https://zoom.us/j/123456789",
        type: "notification",
        priority: "high",
        status: "read",
        sentAt: "2025-01-20T14:30:00Z",
        readAt: "2025-01-20T14:32:00Z",
        attachments: [],
        tags: ["reminder", "session"],
        isStarred: false,
        isArchived: false
      },
      {
        id: 3,
        from: "michael.chen@example.com",
        fromName: "Michael Chen",
        to: "john.martinez@example.com",
        toName: "John Martinez",
        subject: "Thank you for the great session!",
        body: "Hi John,\n\nThank you for the excellent session with Sophia yesterday. She's really improving in algebra and we're very pleased with her progress.\n\nWe'd like to schedule an additional session next week if possible.\n\nBest regards,\nMichael",
        type: "email",
        priority: "normal",
        status: "read",
        sentAt: "2025-01-19T16:45:00Z",
        readAt: "2025-01-19T17:20:00Z",
        attachments: [],
        tags: ["feedback", "positive"],
        isStarred: true,
        isArchived: false
      },
      {
        id: 4,
        from: "john.martinez@example.com",
        fromName: "John Martinez",
        to: "alice.admin@example.com",
        toName: "Alice Nguyen",
        subject: "Re: Weekly Session Report Due",
        body: "Hi Alice,\n\nI've submitted all my session reports for this week. All students are making good progress.\n\nLet me know if you need any additional information.\n\nBest,\nJohn",
        type: "email",
        priority: "normal",
        status: "sent",
        sentAt: "2025-01-20T11:15:00Z",
        readAt: null,
        attachments: [],
        tags: ["reply", "report"],
        isStarred: false,
        isArchived: false
      },
      {
        id: 5,
        from: "system@transparenced.com",
        fromName: "System",
        to: "john.martinez@example.com",
        toName: "John Martinez",
        subject: "New Student Assignment: Noah Khan",
        body: "You have been assigned a new student:\n\nName: Noah Khan\nSubject: Physics\nGrade: 11\nParent: Aisha Khan\n\nPlease review the student profile and schedule an initial session.\n\nStudent Profile: https://transparenced.com/students/noah-khan",
        type: "notification",
        priority: "normal",
        status: "unread",
        sentAt: "2025-01-18T09:00:00Z",
        readAt: null,
        attachments: [],
        tags: ["assignment", "new-student"],
        isStarred: false,
        isArchived: false
      }
    ];

    setMessages(mockMessages);
  }, []);

  const isAdmin = role === 'admin';
  const isTutor = role === 'tutor';

  const getPriorityColor = (priority) => {
    const colors = {
      low: 'bg-gray-100 text-gray-800',
      normal: 'bg-blue-100 text-blue-800',
      high: 'bg-yellow-100 text-yellow-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type) => {
    const icons = {
      email: Mail,
      notification: Bell,
      system: AlertCircle
    };
    const Icon = icons[type] || Mail;
    return <Icon className="h-4 w-4" />;
  };

  const getFilteredMessages = () => {
    let filtered = messages;

    // Filter by tab
    switch (activeTab) {
      case 'inbox':
        filtered = filtered.filter(msg => msg.status !== 'sent' && !msg.isArchived);
        break;
      case 'sent':
        filtered = filtered.filter(msg => msg.status === 'sent');
        break;
      case 'drafts':
        filtered = filtered.filter(msg => msg.status === 'draft');
        break;
      case 'starred':
        filtered = filtered.filter(msg => msg.isStarred);
        break;
      case 'archived':
        filtered = filtered.filter(msg => msg.isArchived);
        break;
    }

    // Filter by search
    if (searchTerm) {
      filtered = filtered.filter(msg => 
        msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.fromName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.toName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(msg => msg.type === filterType);
    }

    return filtered.sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt));
  };

  const handleMessageClick = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
    
    // Mark as read if unread
    if (message.status === 'unread') {
      setMessages(messages.map(msg => 
        msg.id === message.id 
          ? { ...msg, status: 'read', readAt: new Date().toISOString() }
          : msg
      ));
    }
  };

  const handleStar = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId 
        ? { ...msg, isStarred: !msg.isStarred }
        : msg
    ));
  };

  const handleArchive = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId 
        ? { ...msg, isArchived: !msg.isArchived }
        : msg
    ));
  };

  const handleCompose = () => {
    setIsComposing(true);
    setComposeData({
      to: '',
      subject: '',
      body: '',
      type: 'email',
      priority: 'normal'
    });
  };

  const handleSend = () => {
    const newMessage = {
      id: Date.now(),
      from: user?.email || 'current.user@example.com',
      fromName: user?.user_metadata?.display_name || 'Current User',
      to: composeData.to,
      toName: composeData.to, // TODO: Look up actual name
      subject: composeData.subject,
      body: composeData.body,
      type: composeData.type,
      priority: composeData.priority,
      status: 'sent',
      sentAt: new Date().toISOString(),
      readAt: null,
      attachments: [],
      tags: [],
      isStarred: false,
      isArchived: false
    };

    setMessages([newMessage, ...messages]);
    setIsComposing(false);
    setComposeData({
      to: '',
      subject: '',
      body: '',
      type: 'email',
      priority: 'normal'
    });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    }
  };

  const MessageCard = ({ message }) => {
    const isUnread = message.status === 'unread';
    
    return (
      <div 
        className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors ${
          isUnread ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
        }`}
        onClick={() => handleMessageClick(message)}
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center space-x-2">
            {getTypeIcon(message.type)}
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(message.priority)}`}>
              {message.priority}
            </span>
            {message.isStarred && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">{formatDate(message.sentAt)}</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                handleStar(message.id);
              }}
              className="p-1 hover:bg-gray-200 rounded"
            >
              {message.isStarred ? 
                <Star className="h-4 w-4 text-yellow-500 fill-current" /> : 
                <StarOff className="h-4 w-4 text-gray-400" />
              }
            </button>
          </div>
        </div>
        
        <div className="mb-2">
          <h3 className={`font-medium ${isUnread ? 'font-semibold' : ''}`}>
            {activeTab === 'sent' ? message.toName : message.fromName}
          </h3>
          <p className={`text-sm ${isUnread ? 'font-medium' : 'text-gray-600'}`}>
            {message.subject}
          </p>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-2">
          {message.body}
        </p>
        
        {message.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {message.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  const MessageModal = ({ message, onClose }) => {
    if (!message) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{message.subject}</h2>
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleStar(message.id)}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  {message.isStarred ? 
                    <Star className="h-5 w-5 text-yellow-500 fill-current" /> : 
                    <StarOff className="h-5 w-5 text-gray-400" />
                  }
                </button>
                <button 
                  onClick={() => handleArchive(message.id)}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <Archive className="h-5 w-5 text-gray-400" />
                </button>
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Message Header */}
              <div className="border-b border-gray-200 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(message.type)}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(message.priority)}`}>
                      {message.priority}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(message.sentAt).toLocaleString()}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">From:</span>
                    <span className="ml-2 font-medium">{message.fromName}</span>
                    <span className="ml-2 text-gray-500">({message.from})</span>
                  </div>
                  <div>
                    <span className="text-gray-600">To:</span>
                    <span className="ml-2 font-medium">{message.toName}</span>
                    <span className="ml-2 text-gray-500">({message.to})</span>
                  </div>
                </div>
              </div>

              {/* Message Body */}
              <div className="prose max-w-none">
                <div className="whitespace-pre-wrap text-gray-900">
                  {message.body}
                </div>
              </div>

              {/* Attachments */}
              {message.attachments.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Attachments</h4>
                  <div className="space-y-2">
                    {message.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                        <Paperclip className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-700">{attachment.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {message.tags.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {message.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                  <Reply className="h-4 w-4 mr-2" />
                  Reply
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center">
                  <Forward className="h-4 w-4 mr-2" />
                  Forward
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ComposeModal = ({ onClose }) => {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Compose Message</h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                <input
                  type="email"
                  value={composeData.to}
                  onChange={(e) => setComposeData({ ...composeData, to: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="recipient@example.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={composeData.subject}
                  onChange={(e) => setComposeData({ ...composeData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Message subject"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    value={composeData.type}
                    onChange={(e) => setComposeData({ ...composeData, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="email">Email</option>
                    <option value="notification">Notification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={composeData.priority}
                    onChange={(e) => setComposeData({ ...composeData, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  value={composeData.body}
                  onChange={(e) => setComposeData({ ...composeData, body: e.target.value })}
                  rows={8}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Type your message here..."
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button 
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSend}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filteredMessages = getFilteredMessages();
  const unreadCount = messages.filter(msg => msg.status === 'unread' && !msg.isArchived).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Communication Platform</h1>
          <p className="text-gray-600">
            Manage emails, notifications, and platform communications
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="mb-6">
                <button 
                  onClick={handleCompose}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center justify-center"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Compose
                </button>
              </div>
              
              <nav className="space-y-2">
                {[
                  { id: 'inbox', label: 'Inbox', icon: Inbox, count: unreadCount },
                  { id: 'sent', label: 'Sent', icon: Sent, count: null },
                  { id: 'drafts', label: 'Drafts', icon: Draft, count: null },
                  { id: 'starred', label: 'Starred', icon: Star, count: null },
                  { id: 'archived', label: 'Archived', icon: Archive, count: null }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <tab.icon className="h-4 w-4 mr-3" />
                      {tab.label}
                    </div>
                    {tab.count !== null && tab.count > 0 && (
                      <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                        {tab.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              {/* Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900 capitalize">
                    {activeTab} {unreadCount > 0 && activeTab === 'inbox' && `(${unreadCount} unread)`}
                  </h2>
                </div>
                
                <div className="flex space-x-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search messages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="email">Email</option>
                    <option value="notification">Notification</option>
                    <option value="system">System</option>
                  </select>
                </div>
              </div>

              {/* Messages List */}
              <div className="max-h-96 overflow-y-auto">
                {filteredMessages.length > 0 ? (
                  filteredMessages.map(message => (
                    <MessageCard key={message.id} message={message} />
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No messages found</h3>
                    <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Message Modal */}
        {selectedMessage && (
          <MessageModal 
            message={selectedMessage} 
            onClose={() => setSelectedMessage(null)} 
          />
        )}

        {/* Compose Modal */}
        {isComposing && (
          <ComposeModal 
            onClose={() => setIsComposing(false)} 
          />
        )}
      </div>
    </div>
  );
};

export default CommunicationPlatform;



