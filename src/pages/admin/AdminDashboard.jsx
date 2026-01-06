import React, { useState, useEffect, useMemo } from 'react';
import { useUser } from '../../contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { data } from '../../data/fake_data';

// Pre-load all icons from assets/layouticons using Vite's glob import
// Note: From src/pages/admin/, we need to go up two levels (../../) to reach src/
const iconModules = import.meta.glob('../../assets/layouticons/*.{png,jpg,jpeg,svg}', { 
  eager: true,
  import: 'default'
})

// Pre-load score icons
const scoreIconModules = import.meta.glob('../../assets/scoreicons/*.{png,jpg,jpeg,svg}', { 
  eager: true,
  import: 'default'
})

/**
 * Available quick actions - master list that users can choose from
 */
export const AVAILABLE_QUICK_ACTIONS = {
  approvals: {
    id: 'tasks',
    label: 'Check Tasks',
    icon: 'Tasks.svg',
    route: '/admin/approvals'
  },
  reports: {
    id: 'reports',
    label: 'View Today\'s Stats',
    icon: 'Reports.svg',
    route: '/admin/reports'
  },
  schedule: {
    id: 'schedule',
    label: 'Schedule Call',
    icon: 'Schedule.svg',
    route: '/admin/schedule'
  },
  people: {
    id: 'people',
    label: 'People',
    icon: 'People.svg',
    route: '/admin/people'
  },
  jobs: {
    id: 'jobs',
    label: 'Jobs',
    icon: 'Jobs.svg',
    route: '/admin/jobs'
  },
  communication: {
    id: 'communication',
    label: 'Send a Broadcast',
    icon: 'Communication.svg',
    route: '/admin/messages'
  },
  documents: {
    id: 'documents',
    label: 'Review Applications',
    icon: 'Documents.svg',
    route: '/admin/documents'
  },
  billings: {
    id: 'billings',
    label: 'Billing',
    icon: 'Billings.svg',
    route: '/admin/billing'
  },
  tasks: {
    id: 'tasks',
    label: 'Tasks',
    icon: 'Tasks.svg',
    route: '/admin/tasks'
  }
}

/**
 * Helper function to get icon path
 * @param {string} iconName - Name of the icon file (e.g., 'Home.svg')
 * @returns {string|null} - Path to the icon or null if not found
 */
const getIconPath = (iconName) => {
  if (!iconName) return null
  
  const iconKey = `../../assets/layouticons/${iconName.trim()}`
  const iconModule = iconModules[iconKey]
  
  if (!iconModule) return null
  
  // Handle both direct URL strings and module objects
  return typeof iconModule === 'string' ? iconModule : (iconModule?.default || iconModule)
}

/**
 * Map action type to icon name
 * @param {string} actionType - Type of action (e.g., 'Communication', 'People', etc.)
 * @returns {string} - Icon file name
 */
const getActionIcon = (actionType) => {
  const actionIconMap = {
    'Communication': 'Communication.svg',
    'People': 'People.svg',
    'Schedule': 'Schedule.svg',
    'Reports': 'Reports.svg',
    'Documents': 'Documents.svg',
    'Billings': 'Billings.svg',
    'Tasks': 'Tasks.svg',
    'Jobs': 'Jobs.svg'
  }
  return actionIconMap[actionType] || 'Tasks.svg'
}

/**
 * Helper function to get score icon path
 * @param {string} iconName - Name of the score icon file (e.g., 'mood_bad.svg')
 * @returns {string|null} - Path to the icon or null if not found
 */
const getScoreIconPath = (iconName) => {
  if (!iconName) return null
  
  const iconKey = `../../assets/scoreicons/${iconName.trim()}`
  const iconModule = scoreIconModules[iconKey]
  
  if (!iconModule) return null
  
  // Handle both direct URL strings and module objects
  return typeof iconModule === 'string' ? iconModule : (iconModule?.default || iconModule)
}

/**
 * Helper function to get score styling based on score value
 * @param {number} score - Health score value
 * @returns {object} - Object with icon, iconPath, bgColor, and alt text
 */
const getScoreStyling = (score) => {
  if (score < 70) {
    return {
      icon: 'mood_bad.svg',
      iconPath: getScoreIconPath('mood_bad.svg'),
      bgColor: 'bg-[#916575]',
      alt: 'Bad'
    };
  } else if (score < 90) {
    return {
      icon: 'sentiment_calm.svg',
      iconPath: getScoreIconPath('sentiment_calm.svg'),
      bgColor: 'bg-[#927E63]',
      alt: 'Calm'
    };
  } else {
    return {
      icon: 'sentiment_excited.svg',
      iconPath: getIconPath('sentiment_excited.svg'), // This one is in layouticons
      bgColor: 'bg-[#7D8F4D]',
      alt: 'Excited'
    };
  }
}

const AdminDashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const [sessionsToday, setSessionsToday] = useState(0);
  const [tutorsOnline, setTutorsOnline] = useState(0);
  
  // Daily checklist state
  const [dailyChecklist, setDailyChecklist] = useState({
    'check-in-tutors': false,
    'review-applications': false,
    'review-at-risk': false
  });
  
  // Weekly checklist state
  const [weeklyChecklist, setWeeklyChecklist] = useState({
    'check-billing': false,
    'send-broadcast': false,
    'review-sessions': false
  });

  // Expanded section state
  const [expandedSection, setExpandedSection] = useState(null);
  const [selectedHealthCardId, setSelectedHealthCardId] = useState(null);
  
  // Health cards filter state
  const [selectedTutor, setSelectedTutor] = useState('all');
  const [isTutorDropdownOpen, setIsTutorDropdownOpen] = useState(false);
  
  // Critical actions filter state
  const [selectedUrgency, setSelectedUrgency] = useState('all');
  const [isUrgencyDropdownOpen, setIsUrgencyDropdownOpen] = useState(false);
  const [selectedCriticalTutor, setSelectedCriticalTutor] = useState('all');
  const [isCriticalTutorDropdownOpen, setIsCriticalTutorDropdownOpen] = useState(false);
  const [selectedCriticalStudent, setSelectedCriticalStudent] = useState('all');
  const [isCriticalStudentDropdownOpen, setIsCriticalStudentDropdownOpen] = useState(false);
  
  // Get unique tutor names from health cards
  const uniqueTutors = useMemo(() => {
    const tutors = [...new Set(data.student_health_cards.map(card => card.tutor_name))];
    return tutors.sort();
  }, []);
  
  // Get unique tutor names from critical actions
  const uniqueCriticalTutors = useMemo(() => {
    const tutors = [...new Set(data.critical_actions.map(action => action.tutor_name).filter(Boolean))];
    return tutors.sort();
  }, []);
  
  // Get unique student names from critical actions (only where overview_type is "Student")
  const uniqueCriticalStudents = useMemo(() => {
    const students = [...new Set(
      data.critical_actions
        .filter(action => action.overview_type === 'Student')
        .map(action => action.name)
        .filter(Boolean)
    )];
    return students.sort();
  }, []);
  
  // Filter health cards by selected tutor
  const filteredHealthCards = useMemo(() => {
    if (selectedTutor === 'all') {
      return data.student_health_cards;
    }
    return data.student_health_cards.filter(card => card.tutor_name === selectedTutor);
  }, [selectedTutor]);
  
  // Filter critical actions by urgency, tutor, and student
  const filteredCriticalActions = useMemo(() => {
    let filtered = data.critical_actions;
    
    if (selectedUrgency !== 'all') {
      filtered = filtered.filter(action => action.urgency === selectedUrgency);
    }
    
    if (selectedCriticalTutor !== 'all') {
      filtered = filtered.filter(action => action.tutor_name === selectedCriticalTutor);
    }
    
    if (selectedCriticalStudent !== 'all') {
      filtered = filtered.filter(action => action.name === selectedCriticalStudent);
    }
    
    return filtered;
  }, [selectedUrgency, selectedCriticalTutor, selectedCriticalStudent]);

  // Handle hash-based navigation for expanded sections
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove the #
      
      // Check for individual health card view: #health-cards#{card_id}
      if (hash.startsWith('health-cards#')) {
        const cardId = hash.split('#')[1];
        setExpandedSection('health-cards');
        setSelectedHealthCardId(cardId);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 0);
      } else if (hash === 'health-cards' || hash === 'critical-actions' || hash === 'recent-activity') {
        setExpandedSection(hash);
        setSelectedHealthCardId(null);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 0);
      } else {
        setExpandedSection(null);
        setSelectedHealthCardId(null);
      }
    };

    // Check initial hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to top when expanded section changes
  useEffect(() => {
    if (expandedSection === 'health-cards' || expandedSection === 'critical-actions') {
      // Use requestAnimationFrame to ensure DOM is updated
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }, [expandedSection]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isTutorDropdownOpen && !event.target.closest('.tutor-dropdown-container')) {
        setIsTutorDropdownOpen(false);
      }
      if (isUrgencyDropdownOpen && !event.target.closest('.urgency-dropdown-container')) {
        setIsUrgencyDropdownOpen(false);
      }
      if (isCriticalTutorDropdownOpen && !event.target.closest('.critical-tutor-dropdown-container')) {
        setIsCriticalTutorDropdownOpen(false);
      }
      if (isCriticalStudentDropdownOpen && !event.target.closest('.critical-student-dropdown-container')) {
        setIsCriticalStudentDropdownOpen(false);
      }
    };

    if (isTutorDropdownOpen || isUrgencyDropdownOpen || isCriticalTutorDropdownOpen || isCriticalStudentDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isTutorDropdownOpen, isUrgencyDropdownOpen, isCriticalTutorDropdownOpen, isCriticalStudentDropdownOpen]);

  useEffect(() => {
    if (!user) return;

    // Calculate sessions today (using start_time from sessions data)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const sessionsTodayCount = data.sessions.filter(s => {
      if (!s.start_time) return false;
      const sessionDate = new Date(s.start_time);
      return sessionDate >= today && sessionDate < tomorrow;
    }).length;
    
    // For tutors online, count unique tutors with sessions today
    // In a real app, this would check actual online status
    const totalTutors = data.users.filter(u => u.role === 'tutor').length;
    const tutorsWithSessionsToday = new Set(
      data.sessions
        .filter(s => {
          if (!s.start_time) return false;
          const sessionDate = new Date(s.start_time);
          return sessionDate >= today && sessionDate < tomorrow;
        })
        .map(s => s.tutor_id)
        .filter(Boolean) // Remove undefined/null
    ).size;
    
    setSessionsToday(sessionsTodayCount);
    setTutorsOnline(tutorsWithSessionsToday || Math.floor(totalTutors * 0.6)); // Fallback to 60% of tutors
  }, [user]);

  // Get user's first name
  const firstName = user?.firstName || user?.first_name || 'Admin'

  // Get quick actions from user preferences
  // User preferences store action IDs, which we look up from AVAILABLE_QUICK_ACTIONS
  const quickActions = useMemo(() => {
    let actionIds = [];
    
    // Try to get from user object directly (if preferences are on user object)
    if (user?.preferences?.quick_actions && Array.isArray(user.preferences.quick_actions)) {
      // Check if it's the old format (full objects) or new format (just IDs)
      if (user.preferences.quick_actions.length > 0 && typeof user.preferences.quick_actions[0] === 'string') {
        actionIds = user.preferences.quick_actions;
      } else if (user.preferences.quick_actions.length > 0 && user.preferences.quick_actions[0].id) {
        // Old format - extract IDs
        actionIds = user.preferences.quick_actions.map(a => a.id || a.label?.toLowerCase());
      }
    }
    
    // Otherwise, look up user in fake_data by matching role and email/ID
    if (actionIds.length === 0 && (user?.id || user?.email)) {
      const userInData = data.users.find(u => 
        u.id === user.id || 
        u.id === user._id || 
        u.email === user.email ||
        (u.role === user.role && u.email === user.email)
      );
      
      if (userInData?.preferences?.quick_actions && Array.isArray(userInData.preferences.quick_actions)) {
        // Check if it's the old format (full objects) or new format (just IDs)
        if (userInData.preferences.quick_actions.length > 0 && typeof userInData.preferences.quick_actions[0] === 'string') {
          actionIds = userInData.preferences.quick_actions;
        } else if (userInData.preferences.quick_actions.length > 0 && userInData.preferences.quick_actions[0].id) {
          // Old format - extract IDs
          actionIds = userInData.preferences.quick_actions.map(a => a.id || a.label?.toLowerCase());
        }
      }
    }
    
    // Fallback to default actions if none found
    if (actionIds.length === 0) {
      actionIds = ['approvals', 'reports', 'schedule', 'communication', 'documents'];
    }
    
    // Look up full action details from AVAILABLE_QUICK_ACTIONS
    return actionIds
      .map(id => AVAILABLE_QUICK_ACTIONS[id] || AVAILABLE_QUICK_ACTIONS[id.toLowerCase()])
      .filter(Boolean); // Remove any undefined actions
  }, [user]);

  // Helper function to render a health card
  const renderHealthCard = (card) => (
    <div key={card.id} className="border-2 border-[#E6E4F6] rounded-lg px-4 pt-4 pb-0">
      <div className="flex flex-col">
        {/* Section 1: Profile, Name/Class, Score - Clickable */}
        <div 
          className="flex items-center justify-between border-b-2 border-[#E6E4F6] pb-3 mb-3 -mx-4 px-4 cursor-pointer"
          onClick={() => {
            window.location.hash = `health-cards#${card.id}`;
          }}
        >
          <div className="flex items-center gap-3">
            {/* Profile Icon */}
            {getIconPath('Profile.svg') && (
              <img
                src={getIconPath('Profile.svg')}
                alt="Profile"
                className="w-8 h-8"
              />
            )}
            {/* Name and Class */}
            <div className="flex flex-col">
              <div className="text-sm font-semibold text-[#0A2C43]">{card.student_name}</div>
              <div className="text-xs text-[#0A2C43]">{card.class}</div>
            </div>
          </div>
          {/* Score on far right */}
          {(() => {
            const scoreStyle = getScoreStyling(card.health_score);
            return (
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${scoreStyle.bgColor}`}>
                {scoreStyle.iconPath && (
                  <img
                    src={scoreStyle.iconPath}
                    alt={scoreStyle.alt}
                    className="w-4 h-4"
                  />
                )}
                <span className="text-sm font-semibold text-white">{card.health_score}</span>
              </div>
            );
          })()}
        </div>
        
        {/* Section 2: Notifications */}
        <div className="border-b-2 border-[#E6E4F6] pb-5 pt-2 mb-5 -mx-4 px-5">
          {card.notifications && card.notifications.length > 0 ? (
            <div className="flex flex-col gap-4">
              {card.notifications.map((notification, index) => (
                <div key={index} className="flex items-center gap-2">
                  {getIconPath('notifications.svg') && (
                    <img
                      src={getIconPath('notifications.svg')}
                      alt="Notifications"
                      className="w-4 h-4"
                    />
                  )}
                  <span className="font-medium text-sm text-[#931818]">
                    {notification}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-4">
              {getIconPath('notifications.svg') && (
                <img
                  src={getIconPath('notifications.svg')}
                  alt="Notifications"
                  className="w-4 h-4 opacity-50"
                />
              )}
              <span className="text-sm text-[#59528C]">No notifications</span>
            </div>
          )}
        </div>
        
        {/* Section 3: Sessions Remaining */}
        <div className="border-b-2 border-[#E6E4F6] pb-5 mb-3 -mx-4 px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {getIconPath('Tasks.svg') && (
                <img
                  src={getIconPath('Tasks.svg')}
                  alt="Tasks"
                  className="w-4 h-4"
                />
              )}
              <span className="ml-1 font-medium text-sm text-[#322C5D]">
                {card.sessions_remaining} sessions remaining
              </span>
            </div>
            {getIconPath('RightArrow.svg') && (
              <img
                src={getIconPath('RightArrow.svg')}
                alt="Arrow"
                className="w-3 h-3 cursor-pointer"
              />
            )}
          </div>
        </div>
        
        {/* Section 4: Tutor */}
        <div className="flex items-center justify-between pb-4">
          <div className="flex items-center gap-3">
            {/* Profile Icon */}
            {getIconPath('Profile.svg') && (
              <img
                src={getIconPath('Profile.svg')}
                alt="Profile"
                className="w-8 h-8"
              />
            )}
            {/* Tutor Name and Department */}
            <div className="flex flex-col">
              <div className="text-sm font-semibold text-[#0A2C43]">{card.tutor_name}</div>
              <div className="text-xs text-[#0A2C43]">{card.tutor_department}</div>
            </div>
          </div>
          {/* Message Button */}
          <button className="px-4 py-2 bg-white border-2 border-[#567E8E] text-[#567E8E] text-xs font-medium rounded-full hover:bg-gray-50 transition-colors uppercase cursor-pointer">
            MESSAGE
          </button>
        </div>
      </div>
    </div>
  );

  // Helper function to render a critical action for expanded view
  const renderCriticalActionExpanded = (action) => (
    <div
      key={action.id}
      className="border-2 border-[#322C5D] rounded-lg p-4 flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1">
        <div className="text-xs text-[#858789] font-medium uppercase">
          {action.overview_type || action.type}
        </div>
        <div className="text-sm font-medium text-[#A74731]">{action.name}</div>
      </div>
      
      {/* Risk Section */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-[#858789] font-medium">RISK</div>
        <div className="text-sm text-[#0D131C] font-medium">{action.risk_description}</div>
      </div>
      
      {/* Suggested Action Section - Styled as Button */}
      <div className="flex flex-col gap-1">
        <div className="text-xs text-[#858789] font-medium">SUGGESTED ACTION</div>
        <div
          className="flex items-center gap-1.5 px-4 py-2 bg-[#322C5D] rounded-xl cursor-pointer self-start"
          onClick={() => {
            // Empty for now
          }}
        >
          {(() => {
            if (!action.action_type) return null;
            const iconName = getActionIcon(action.action_type);
            const iconPath = getIconPath(iconName);
            if (!iconPath) return null;
            return (
              <img
                src={iconPath}
                alt="Action"
                className="w-4 h-4"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            );
          })()}
          <span className="text-sm text-white font-medium">{action.suggested_action}</span>
        </div>
      </div>
    </div>
  );

  // Helper function to render a critical action for main dashboard
  const renderCriticalAction = (action) => (
    <div
      key={action.id}
      className="border-2 border-[#322C5D] rounded-lg p-3 flex flex-col gap-3"
    >
      {/* Notification Message */}
      <div className="flex items-center gap-2">
        {getIconPath('notifications.svg') && (
          <img
            src={getIconPath('notifications.svg')}
            alt="Action"
            className="w-4 h-4"
          />
        )}
        <span className="text-sm text-[#322C5D]">{action.label}</span>
      </div>
      
      {/* Action Button - Bottom Right */}
      <div className="flex justify-end">
        <div
          className="flex items-center gap-1.5 px-4 py-2 bg-[#322C5D] rounded-xl cursor-pointer"
          onClick={() => {
            // Empty for now
          }}
        >
          {(() => {
            if (!action.action_type) return null;
            const iconName = getActionIcon(action.action_type);
            const iconPath = getIconPath(iconName);
            if (!iconPath) return null;
            return (
              <img
                src={iconPath}
                alt="Action"
                className="w-4 h-4"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            );
          })()}
          <span className="text-sm text-white font-medium">{action.action_label}</span>
        </div>
      </div>
    </div>
  );

  // Helper function to render a recommended item
  const renderRecommendedItem = (item) => (
    <div
      key={item.id}
      className="border-2 border-[#C6C6C6] rounded-lg p-3 flex flex-col gap-3"
    >
      {/* Notification Message */}
      <div className="flex items-center gap-2">
        {getIconPath('notifications.svg') && (
          <img
            src={getIconPath('notifications.svg')}
            alt="Action"
            className="w-4 h-4"
          />
        )}
        <span className="text-sm text-[#322C5D]">{item.label}</span>
      </div>
      
      {/* Action Button - Bottom Right */}
      <div className="flex justify-end">
        <div
          className="flex items-center gap-1.5 px-4 py-2 bg-[#322C5D] rounded-xl cursor-pointer"
          onClick={() => {
            // Empty for now
          }}
        >
          {(() => {
            if (!item.action_type) return null;
            const iconName = getActionIcon(item.action_type);
            const iconPath = getIconPath(iconName);
            if (!iconPath) return null;
            return (
              <img
                src={iconPath}
                alt="Action"
                className="w-4 h-4"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            );
          })()}
          <span className="text-sm text-white font-medium">{item.action_label}</span>
        </div>
      </div>
    </div>
  );

  // If a section is expanded, show the expanded view
  if (expandedSection === 'health-cards' || expandedSection === 'critical-actions') {
    // Check if viewing a single health card
    if (expandedSection === 'health-cards' && selectedHealthCardId) {
      const selectedCard = data.student_health_cards.find(card => card.id === selectedHealthCardId);
      
      if (selectedCard) {
        return (
          <div className="min-h-screen bg-white select-none">
            <div className="max-w-7xl mx-auto px-2 py-8">
              {/* Back Header with Export Button */}
              <div className="mb-6 flex items-center justify-between">
                <button
                  onClick={() => {
                    setSelectedHealthCardId(null);
                    window.location.hash = 'health-cards';
                  }}
                  className="flex items-center gap-2 text-[#322C5D] hover:opacity-70 transition-opacity cursor-pointer"
                >
                  {getIconPath('LeftArrow.svg') && (
                    <img
                      src={getIconPath('LeftArrow.svg')}
                      alt="Back"
                      className="w-3 h-3"
                    />
                  )}
                  <span className="text-sm font-medium">Back to HealthCards</span>
                </button>
                
                {/* Export Data Button */}
                <button className="flex items-center gap-2 px-4 py-2 bg-[#322C5D] text-white rounded-xl hover:opacity-90 transition-opacity">
                  {getIconPath('Documents.svg') && (
                    <img
                      src={getIconPath('Documents.svg')}
                      alt="Export"
                      className="w-4 h-4"
                      style={{ filter: 'brightness(0) invert(1)' }}
                    />
                  )}
                  <span className="text-sm font-medium">Export Data</span>
                </button>
              </div>

              {/* Single Health Card View - New Header */}
              <div className="w-full border-2 border-[#C6C6C6] rounded-lg p-6 mb-6">
                <div className="flex items-center">
                  {/* First Section: Score and Course Info - 33% width */}
                  <div className="flex items-center gap-4 w-1/4">
                    {/* Health Score */}
                    {(() => {
                      const scoreStyle = getScoreStyling(selectedCard.health_score);
                      return (
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${scoreStyle.bgColor}`}>
                          {scoreStyle.iconPath && (
                            <img
                              src={scoreStyle.iconPath}
                              alt={scoreStyle.alt}
                              className="w-4 h-4"
                            />
                          )}
                          <span className="text-sm font-semibold text-white">{selectedCard.health_score}</span>
                        </div>
                      );
                    })()}
                    
                    {/* Course Info Stack */}
                    <div className="flex flex-col">
                      {/* Course Label */}
                      <div className="text-xs text-[#858789] font-medium mb-1">Course</div>
                      
                      {/* Course Name */}
                      <div className="text-sm font-semibold text-[#0A2C43] mb-0.5">{selectedCard.tutor_department}</div>
                      
                      {/* Sessions Count */}
                      <div className="text-xs text-[#0A2C43]">{selectedCard.sessions_remaining} sessions</div>
                    </div>
                  </div>
                  
                  {/* Vertical Bar */}
                  <div className="w-0.5 h-16 bg-[#C6C6C6] mx-6"></div>
                  
                  {/* Second Section - 67% width */}
                  <div className="flex-1 flex items-center gap-8">
                    {/* Student Section */}
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="text-xs font-medium text-[#A74731] uppercase">Student</div>
                      <div className="flex items-center gap-3">
                        {getIconPath('Profile.svg') && (
                          <img
                            src={getIconPath('Profile.svg')}
                            alt="Student"
                            className="w-10 h-10"
                          />
                        )}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="text-sm font-semibold text-[#0A2C43]">{selectedCard.student_name}</div>
                          {(() => {
                            const scoreStyle = getScoreStyling(selectedCard.student_health_score);
                            return (
                              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${scoreStyle.bgColor}`}>
                                {scoreStyle.iconPath && (
                                  <img
                                    src={scoreStyle.iconPath}
                                    alt={scoreStyle.alt}
                                    className="w-4 h-4"
                                  />
                                )}
                                <span className="text-sm font-semibold text-white">{selectedCard.student_health_score}</span>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                    
                    {/* Tutor Section */}
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="text-xs font-medium text-[#3A6A60] uppercase">Tutor</div>
                      <div className="flex items-center gap-3">
                        {getIconPath('Profile.svg') && (
                          <img
                            src={getIconPath('Profile.svg')}
                            alt="Tutor"
                            className="w-10 h-10"
                          />
                        )}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="text-sm font-semibold text-[#0A2C43]">{selectedCard.tutor_name}</div>
                          {(() => {
                            const scoreStyle = getScoreStyling(selectedCard.tutor_health_score);
                            return (
                              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${scoreStyle.bgColor}`}>
                                {scoreStyle.iconPath && (
                                  <img
                                    src={scoreStyle.iconPath}
                                    alt={scoreStyle.alt}
                                    className="w-4 h-4"
                                  />
                                )}
                                <span className="text-sm font-semibold text-white">{selectedCard.tutor_health_score}</span>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                    
                    {/* Parent Section */}
                    <div className="flex-1 flex flex-col gap-2">
                      <div className="text-xs font-medium text-[#7C3232] uppercase">Parent</div>
                      <div className="flex items-center gap-3">
                        {getIconPath('Profile.svg') && (
                          <img
                            src={getIconPath('Profile.svg')}
                            alt="Parent"
                            className="w-10 h-10"
                          />
                        )}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="text-sm font-semibold text-[#0A2C43]">{selectedCard.parent_name}</div>
                          {(() => {
                            const scoreStyle = getScoreStyling(selectedCard.parent_health_score);
                            return (
                              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${scoreStyle.bgColor}`}>
                                {scoreStyle.iconPath && (
                                  <img
                                    src={scoreStyle.iconPath}
                                    alt={scoreStyle.alt}
                                    className="w-4 h-4"
                                  />
                                )}
                                <span className="text-sm font-semibold text-white">{selectedCard.parent_health_score}</span>
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Three Subsections Section */}
              <div className="w-full flex gap-[3%] mb-6">
                {/* First Section: Learning Progress - 38% */}
                <div className="w-[38%]">
                  <div className="flex items-center gap-2 mb-4">
                    {getIconPath('Reports.svg') && (
                      <img
                        src={getIconPath('Reports.svg')}
                        alt="Reports"
                        className="w-5 h-5"
                      />
                    )}
                    <h3 className="text-sm font-semibold text-[#59528C] uppercase">LEARNING PROGRESS</h3>
                  </div>
                  {/* Gray Square */}
                  <div className="w-full h-64 bg-gray-300 rounded-lg"></div>
                </div>
                
                {/* Second Section: Recommended Items - 28% */}
                <div className="w-[28%]">
                  <div className="flex flex-col gap-3">
                    {data.recommended_items.map(renderRecommendedItem)}
                  </div>
                </div>
                
                {/* Third Section: Positive Trends - 28% */}
                <div className="w-[28%]">
                  <h3 className="text-sm font-semibold text-[#59528C] uppercase mb-4">POSITIVE TRENDS</h3>
                  {/* Positive trends list */}
                  <ul className="flex flex-col gap-2">
                    {data.positive_trends.map((trend, index) => (
                      <li key={index} className="text-sm text-[#0A2C43] flex items-start gap-2">
                        <span className="text-[#59528C] text-base leading-none mt-0.5">•</span>
                        <span>{trend}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Next Section: Three Equal Subsections */}
              <div className="w-full flex gap-12 mb-6">
                {/* First Section: Uploaded Documents - 33.33% */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    {getIconPath('Documents.svg') && (
                      <img
                        src={getIconPath('Documents.svg')}
                        alt="Documents"
                        className="w-5 h-5"
                      />
                    )}
                    <h3 className="text-sm font-semibold text-[#59528C] uppercase">UPLOADED DOCUMENTS</h3>
                  </div>
                  {/* Uploaded Documents List */}
                  <div className="flex flex-col gap-3">
                    {data.uploaded_documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="border-2 border-[#A74731] rounded-xl p-3 flex items-center gap-3"
                      >
                        {getIconPath('Documents.svg') && (
                          <img
                            src={getIconPath('Documents.svg')}
                            alt="Document"
                            className="w-5 h-5"
                            style={{ filter: 'brightness(0) saturate(100%) invert(27%) sepia(65%) saturate(2000%) hue-rotate(340deg) brightness(0.7) contrast(1.2)' }}
                          />
                        )}
                        <span className="text-sm font-medium text-[#A74731]">{doc.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Second Section: Engagement Metrics - 33.33% */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    {getIconPath('Reports.svg') && (
                      <img
                        src={getIconPath('Reports.svg')}
                        alt="Reports"
                        className="w-5 h-5"
                      />
                    )}
                    <h3 className="text-sm font-semibold text-[#59528C] uppercase">ENGAGEMENT METRICS</h3>
                  </div>
                  
                  {/* Two Vertical Subsections */}
                  <div className="flex flex-col gap-6">
                    {/* Assignment Completion */}
                    <div>
                      <h4 className="text-xs font-semibold text-[#59528C] uppercase mb-3">ASSIGNMENT COMPLETION</h4>
                      <div className="w-full h-32 bg-gray-300 rounded-lg"></div>
                    </div>
                    
                    {/* Session Participation */}
                    <div>
                      <h4 className="text-xs font-semibold text-[#59528C] uppercase mb-3">SESSION PARTICIPATION</h4>
                      <div className="w-full h-32 bg-gray-300 rounded-lg"></div>
                    </div>
                  </div>
                </div>
                
                {/* Third Section - 33.33% */}
                <div className="flex-1">
                  {/* Third section content will go here */}
                </div>
              </div>
            </div>
          </div>
        );
      }
    }
    
    return (
      <div className="min-h-screen bg-white select-none">
        <div className="max-w-7xl mx-auto px-2 py-8">
          {/* Back Header */}
          <div className="mb-6">
            <button
              onClick={() => {
                setExpandedSection(null);
                setSelectedHealthCardId(null);
                window.location.hash = '';
              }}
              className="flex items-center gap-2 text-[#322C5D] hover:opacity-70 transition-opacity cursor-pointer"
            >
              {getIconPath('LeftArrow.svg') && (
                <img
                  src={getIconPath('LeftArrow.svg')}
                  alt="Back"
                  className="w-3 h-3"
                />
              )}
              <span className="text-sm font-medium">Back to Home</span>
            </button>
          </div>

          {/* Expanded Content */}
          {expandedSection === 'health-cards' && (
            <div>
              {/* Header Row */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-[#59528C]">HEALTHCARDS</h2>
                <div className="flex items-center gap-3">
                  {/* Sort By Tutor Dropdown */}
                  <div className="relative tutor-dropdown-container">
                    <button
                      onClick={() => setIsTutorDropdownOpen(!isTutorDropdownOpen)}
                      className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
                    >
                      <span className="whitespace-nowrap">By tutor:</span>
                      <span className="flex-1 text-left">{selectedTutor === 'all' ? 'All' : selectedTutor}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isTutorDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            setSelectedTutor('all');
                            setIsTutorDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg ${
                            selectedTutor === 'all' ? 'bg-gray-100 font-medium' : 'font-medium'
                          }`}
                        >
                          All
                        </button>
                        {uniqueTutors.map((tutor, index) => (
                          <button
                            key={tutor}
                            onClick={() => {
                              setSelectedTutor(tutor);
                              setIsTutorDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors ${
                              index === uniqueTutors.length - 1 ? 'rounded-b-lg' : ''
                            } ${
                              selectedTutor === tutor ? 'bg-gray-100 font-medium' : ''
                            }`}
                          >
                            {tutor}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Export Data Button */}
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#322C5D] text-white rounded-xl hover:opacity-90 transition-opacity">
                    {getIconPath('Documents.svg') && (
                      <img
                        src={getIconPath('Documents.svg')}
                        alt="Export"
                        className="w-4 h-4"
                        style={{ filter: 'brightness(0) invert(1)' }}
                      />
                    )}
                    <span className="text-sm font-medium">Export Data</span>
                  </button>
                </div>
              </div>
              
              {/* Health Cards Grid */}
              <div className="grid grid-cols-3 gap-x-6 gap-y-5 items-start">
                {filteredHealthCards.map(renderHealthCard)}
              </div>
            </div>
          )}

          {expandedSection === 'critical-actions' && (
            <div>
              {/* Header Row */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-[#59528C]">CRITICAL ACTIONS</h2>
                <div className="flex items-center gap-3">
                  {/* Sort By Urgency Dropdown */}
                  <div className="relative urgency-dropdown-container">
                    <button
                      onClick={() => setIsUrgencyDropdownOpen(!isUrgencyDropdownOpen)}
                      className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
                    >
                      <span className="whitespace-nowrap">By urgency:</span>
                      <span className="flex-1 text-left">{selectedUrgency === 'all' ? 'All' : selectedUrgency.charAt(0).toUpperCase() + selectedUrgency.slice(1)}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isUrgencyDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            setSelectedUrgency('all');
                            setIsUrgencyDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg font-medium ${
                            selectedUrgency === 'all' ? 'bg-gray-100' : ''
                          }`}
                        >
                          All
                        </button>
                        {['high', 'medium', 'low'].map((urgency, index) => (
                          <button
                            key={urgency}
                            onClick={() => {
                              setSelectedUrgency(urgency);
                              setIsUrgencyDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors font-medium ${
                              index === 2 ? 'rounded-b-lg' : ''
                            } ${
                              selectedUrgency === urgency ? 'bg-gray-100' : ''
                            }`}
                          >
                            {urgency.charAt(0).toUpperCase() + urgency.slice(1)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Sort By Tutor Dropdown */}
                  <div className="relative critical-tutor-dropdown-container">
                    <button
                      onClick={() => setIsCriticalTutorDropdownOpen(!isCriticalTutorDropdownOpen)}
                      className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
                    >
                      <span className="whitespace-nowrap">By tutor:</span>
                      <span className="flex-1 text-left">{selectedCriticalTutor === 'all' ? 'All' : selectedCriticalTutor}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isCriticalTutorDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            setSelectedCriticalTutor('all');
                            setIsCriticalTutorDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg font-medium ${
                            selectedCriticalTutor === 'all' ? 'bg-gray-100' : ''
                          }`}
                        >
                          All
                        </button>
                        {uniqueCriticalTutors.map((tutor, index) => (
                          <button
                            key={tutor}
                            onClick={() => {
                              setSelectedCriticalTutor(tutor);
                              setIsCriticalTutorDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors font-medium ${
                              index === uniqueCriticalTutors.length - 1 ? 'rounded-b-lg' : ''
                            } ${
                              selectedCriticalTutor === tutor ? 'bg-gray-100' : ''
                            }`}
                          >
                            {tutor}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Sort By Student Dropdown */}
                  <div className="relative critical-student-dropdown-container">
                    <button
                      onClick={() => setIsCriticalStudentDropdownOpen(!isCriticalStudentDropdownOpen)}
                      className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
                    >
                      <span className="whitespace-nowrap">By student:</span>
                      <span className="flex-1 text-left">{selectedCriticalStudent === 'all' ? 'All' : selectedCriticalStudent}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isCriticalStudentDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                        <button
                          onClick={() => {
                            setSelectedCriticalStudent('all');
                            setIsCriticalStudentDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg font-medium ${
                            selectedCriticalStudent === 'all' ? 'bg-gray-100' : ''
                          }`}
                        >
                          All
                        </button>
                        {uniqueCriticalStudents.map((student, index) => (
                          <button
                            key={student}
                            onClick={() => {
                              setSelectedCriticalStudent(student);
                              setIsCriticalStudentDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors font-medium ${
                              index === uniqueCriticalStudents.length - 1 ? 'rounded-b-lg' : ''
                            } ${
                              selectedCriticalStudent === student ? 'bg-gray-100' : ''
                            }`}
                          >
                            {student}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Critical Actions Grid */}
              <div className="grid grid-cols-4 gap-x-6 gap-y-5 items-start">
                {filteredCriticalActions.map(renderCriticalActionExpanded)}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white select-none">
      <div className="max-w-7xl mx-auto px-2 py-8">
        {/* Welcome Header Row */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#0D131C]">
            Welcome back, {firstName}!
          </h1>
          
          <div className="flex items-center gap-6 select-none">
            {/* Sessions Today */}
            <div className="flex items-center gap-2">
              <span className="text-[#0D131C] font-medium">Sessions Today</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#322C5D] flex items-center justify-center">
                <span className="text-[#322C5D] text-sm font-semibold">{sessionsToday}</span>
              </div>
            </div>
            
            {/* Tutors Online */}
            <div className="flex items-center gap-2">
              <span className="text-[#0D131C] font-medium">Tutors Online</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#322C5D] flex items-center justify-center">
                <span className="text-[#322C5D] text-sm font-semibold">{tutorsOnline}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <div className="grid grid-cols-5 gap-8">
            {/* Quick Action Boxes - pulled from user preferences, each 1/5 width */}
            {quickActions.map((action) => {
              const iconPath = action?.icon ? getIconPath(action.icon) : null;
              
              return (
                <button
                  key={action.id}
                  onClick={() => action.route && navigate(action.route)}
                  className="flex flex-col items-center justify-center p-3 bg-[#E6E4F6] rounded-lg hover:shadow-md transition-all cursor-pointer select-none"
                >
                  {/* Icon - centered */}
                  <div className="w-6 h-6 mb-1.5 flex items-center justify-center">
                    {iconPath ? (
                      <img
                        src={iconPath}
                        alt={action.label}
                        className="w-6 h-6 object-contain"
                      />
                    ) : (
                      <div className="w-6 h-6 bg-white/50 rounded flex items-center justify-center">
                        <span className="text-[#322C5D] text-xs">?</span>
                      </div>
                    )}
                  </div>
                  {/* Text below icon */}
                  <span className="text-xs font-medium text-[#322C5D] text-center">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Daily and Weekly Checklists */}
        <div className="mb-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Daily Checklist */}
            <div className="border-2 border-[#E6E4F6] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                {getIconPath('Checklist.svg') && (
                  <img
                    src={getIconPath('Checklist.svg')}
                    alt="Checklist"
                    className="w-5 h-5"
                  />
                )}
                <h2 className="text-lg font-semibold text-[#59528C]">DAILY CHECKLIST</h2>
              </div>
              <div className="space-y-1">
                {/* Check-in with tutors */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setDailyChecklist(prev => ({
                    ...prev,
                    'check-in-tutors': !prev['check-in-tutors']
                  }))}
                >
                  <img
                    src={getIconPath(dailyChecklist['check-in-tutors'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={dailyChecklist['check-in-tutors'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Check-in with tutors</span>
                </div>
                
                {/* Review new applications */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setDailyChecklist(prev => ({
                    ...prev,
                    'review-applications': !prev['review-applications']
                  }))}
                >
                  <img
                    src={getIconPath(dailyChecklist['review-applications'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={dailyChecklist['review-applications'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Review new applications</span>
                </div>
                
                {/* Review at-risk gigs */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setDailyChecklist(prev => ({
                    ...prev,
                    'review-at-risk': !prev['review-at-risk']
                  }))}
                >
                  <img
                    src={getIconPath(dailyChecklist['review-at-risk'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={dailyChecklist['review-at-risk'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Review at-risk gigs</span>
                </div>
              </div>
            </div>

            {/* Weekly Checklist */}
            <div className="border-2 border-[#E6E4F6] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
                {getIconPath('Checklist.svg') && (
                  <img
                    src={getIconPath('Checklist.svg')}
                    alt="Checklist"
                    className="w-5 h-5"
                  />
                )}
                <h2 className="text-lg font-semibold text-[#59528C]">WEEKLY CHECKLIST</h2>
              </div>
              <div className="space-y-1">
                {/* Check billing statuses */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setWeeklyChecklist(prev => ({
                    ...prev,
                    'check-billing': !prev['check-billing']
                  }))}
                >
                  <img
                    src={getIconPath(weeklyChecklist['check-billing'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={weeklyChecklist['check-billing'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Check billing statuses</span>
                </div>
                
                {/* Send weekly broadcast */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setWeeklyChecklist(prev => ({
                    ...prev,
                    'send-broadcast': !prev['send-broadcast']
                  }))}
                >
                  <img
                    src={getIconPath(weeklyChecklist['send-broadcast'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={weeklyChecklist['send-broadcast'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Send weekly broadcast</span>
                </div>
                
                {/* Review and update sessions */}
                <div 
                  className="flex items-center gap-3 cursor-pointer"
                  onClick={() => setWeeklyChecklist(prev => ({
                    ...prev,
                    'review-sessions': !prev['review-sessions']
                  }))}
                >
                  <img
                    src={getIconPath(weeklyChecklist['review-sessions'] ? 'Checkbox-checked.svg' : 'Checkbox-unchecked.svg')}
                    alt={weeklyChecklist['review-sessions'] ? 'Checked' : 'Unchecked'}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-[#59528C]">Review and update sessions</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t-2 border-[#E6E4F6] my-5"></div>

        {/* Health Cards and Right Sections */}
        <div className="flex gap-10">
          {/* Left Section - Health Cards (60%) */}
          <div className="flex-[0_0_60%]">
            <div className="flex items-center gap-6 mb-4">
              <h2 className="text-lg font-semibold text-[#59528C]">Health Cards</h2>
              <a 
                href="#health-cards" 
                onClick={(e) => {
                  e.preventDefault();
                  const newSection = expandedSection === 'health-cards' ? null : 'health-cards';
                  if (newSection) {
                    // Scroll immediately when expanding
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                  setExpandedSection(newSection);
                  window.location.hash = newSection ? 'health-cards' : '';
                }}
                className="text-sm underline text-[#59528C] cursor-pointer"
              >
                See All
              </a>
            </div>
            {/* Health Cards Grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 items-start">
              {data.student_health_cards.slice(0, 4).map(renderHealthCard)}
            </div>
          </div>

          {/* Right Section - Stacked (40%) */}
          <div className="flex-[0_0_35%] flex flex-col gap-6">
            {/* Critical Actions */}
            <div>
              <div className="flex items-center gap-6 mb-4">
                <h2 className="text-lg font-semibold text-[#59528C]">Critical Actions</h2>
                <a 
                  href="#critical-actions" 
                  onClick={(e) => {
                    e.preventDefault();
                    const newSection = expandedSection === 'critical-actions' ? null : 'critical-actions';
                    if (newSection) {
                      // Scroll immediately when expanding
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                    setExpandedSection(newSection);
                    window.location.hash = newSection ? 'critical-actions' : '';
                  }}
                  className="text-sm underline text-[#59528C] cursor-pointer"
                >
                  See All
                </a>
              </div>
              {/* Critical Actions List */}
              <div className="flex flex-col gap-3">
                {data.critical_actions.slice(0, 3).map(renderCriticalAction)}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="flex items-center gap-6 mb-4">
                <h2 className="text-lg font-semibold text-[#59528C]">Recent Activity</h2>
                {/* <a 
                  href="#recent-activity" 
                  onClick={(e) => {
                    e.preventDefault();
                    setExpandedSection(expandedSection === 'recent-activity' ? null : 'recent-activity');
                    window.location.hash = expandedSection === 'recent-activity' ? '' : 'recent-activity';
                  }}
                  className="text-sm underline text-[#59528C] cursor-pointer"
                >
                  See All
                </a> */}
              </div>
              {/* Recent Activity List */}
              <div className="flex flex-col gap-5">
                {data.recent_activities
                  .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
                  .slice(0, expandedSection === 'recent-activity' ? data.recent_activities.length : 5)
                  .map((activity) => (
                    <div key={activity.id} className="text-sm text-black">
                      {activity.description}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
