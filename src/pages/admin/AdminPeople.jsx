import React, { useState, useEffect, useMemo } from 'react';
import { data } from '../../data/fake_data';

// Pre-load all icons from assets/layouticons using Vite's glob import
const iconModules = import.meta.glob('../../assets/layouticons/*.{png,jpg,jpeg,svg}', { 
  eager: true,
  import: 'default'
})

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

function AdminPeople() {
  const [tutorsOnline, setTutorsOnline] = useState(0);
  const [currentlyInSession, setCurrentlyInSession] = useState(0);
  const [selectedTab, setSelectedTab] = useState('ALL');
  const [isStudentDropdownOpen, setIsStudentDropdownOpen] = useState(false);
  const [isTutorDropdownOpen, setIsTutorDropdownOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('all');
  const [selectedTutor, setSelectedTutor] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Calculate tutors online - count unique tutors with sessions today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const tutorsWithSessionsToday = new Set(
      data.sessions
        .filter(s => {
          if (!s.start_time) return false;
          const sessionDate = new Date(s.start_time);
          return sessionDate >= today && sessionDate < tomorrow;
        })
        .map(s => s.tutor_id)
        .filter(Boolean)
    ).size;
    
    const totalTutors = data.users.filter(u => u.role === 'tutor').length;
    setTutorsOnline(tutorsWithSessionsToday || Math.floor(totalTutors * 0.6));

    // Calculate currently in session - count sessions with status "active" or "in-progress"
    const activeSessions = data.sessions.filter(s => 
      s.status === 'active' || s.status === 'in-progress' || s.status === 'in_progress'
    ).length;
    setCurrentlyInSession(activeSessions);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isStudentDropdownOpen && !event.target.closest('.student-dropdown-container')) {
        setIsStudentDropdownOpen(false);
      }
      if (isTutorDropdownOpen && !event.target.closest('.tutor-dropdown-container')) {
        setIsTutorDropdownOpen(false);
      }
    };

    if (isStudentDropdownOpen || isTutorDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isStudentDropdownOpen, isTutorDropdownOpen]);

  // Get unique students and tutors for dropdowns
  const uniqueStudents = useMemo(() => {
    const students = data.users.filter(u => u.role === 'student');
    return students.map(s => `${s.firstName || s.first_name || ''} ${s.lastName || s.last_name || ''}`.trim() || s.email || 'Unknown').filter(Boolean);
  }, []);

  const uniqueTutors = useMemo(() => {
    const tutors = data.users.filter(u => u.role === 'tutor');
    return tutors.map(t => `${t.firstName || t.first_name || ''} ${t.lastName || t.last_name || ''}`.trim() || t.email || 'Unknown').filter(Boolean);
  }, []);

  // Filter and get people to display
  const filteredPeople = useMemo(() => {
    let people = [];

    // Helper to get full name
    const getFullName = (user) => {
      return `${user.firstName || user.first_name || ''} ${user.lastName || user.last_name || ''}`.trim() || user.email || 'Unknown';
    };

    // Helper to get tutors for a student
    const getTutorsForStudent = (studentId) => {
      const jobs = data.jobs.filter(j => j.student_id === studentId);
      const tutorIds = [...new Set(jobs.map(j => j.tutor_id))];
      return tutorIds.map(id => {
        const tutor = data.users.find(u => u.id === id);
        return tutor ? getFullName(tutor) : null;
      }).filter(Boolean);
    };

    // Helper to get parent for a student
    const getParentForStudent = (studentId) => {
      const student = data.users.find(u => u.id === studentId);
      if (student && student.parent_id) {
        const parent = data.users.find(u => u.id === student.parent_id);
        return parent ? getFullName(parent) : null;
      }
      return null;
    };

    // Helper to get students for a tutor
    const getStudentsForTutor = (tutorId) => {
      const jobs = data.jobs.filter(j => j.tutor_id === tutorId);
      const studentIds = [...new Set(jobs.map(j => j.student_id))];
      return studentIds.map(id => {
        const student = data.users.find(u => u.id === id);
        return student ? getFullName(student) : null;
      }).filter(Boolean);
    };

    // Filter by selected tab
    if (selectedTab === 'ALL') {
      people = data.users.filter(u => ['student', 'tutor', 'parent'].includes(u.role));
    } else if (selectedTab === 'STUDENTS') {
      people = data.users.filter(u => u.role === 'student');
    } else if (selectedTab === 'TUTORS') {
      people = data.users.filter(u => u.role === 'tutor');
    } else if (selectedTab === 'PARENTS') {
      people = data.users.filter(u => u.role === 'parent');
    }

    // Apply dropdown filters
    if (selectedStudent !== 'all') {
      const selectedStudentUser = data.users.find(u => {
        const fullName = getFullName(u);
        return fullName === selectedStudent && u.role === 'student';
      });
      if (selectedStudentUser) {
        // Show student + their parent + their tutors
        const relatedPeople = [selectedStudentUser];
        const parent = data.users.find(u => u.id === selectedStudentUser.parent_id);
        if (parent) relatedPeople.push(parent);
        const tutorIds = [...new Set(data.jobs.filter(j => j.student_id === selectedStudentUser.id).map(j => j.tutor_id))];
        tutorIds.forEach(tutorId => {
          const tutor = data.users.find(u => u.id === tutorId);
          if (tutor) relatedPeople.push(tutor);
        });
        people = relatedPeople;
      }
    }

    if (selectedTutor !== 'all') {
      const selectedTutorUser = data.users.find(u => {
        const fullName = getFullName(u);
        return fullName === selectedTutor && u.role === 'tutor';
      });
      if (selectedTutorUser) {
        // Show tutor + their students
        const relatedPeople = [selectedTutorUser];
        const studentIds = [...new Set(data.jobs.filter(j => j.tutor_id === selectedTutorUser.id).map(j => j.student_id))];
        studentIds.forEach(studentId => {
          const student = data.users.find(u => u.id === studentId);
          if (student) relatedPeople.push(student);
        });
        people = relatedPeople;
      }
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      people = people.filter(p => {
        const fullName = getFullName(p).toLowerCase();
        const email = (p.email || '').toLowerCase();
        return fullName.includes(query) || email.includes(query);
      });
    }

    // Remove duplicates and return with relationship data
    const uniquePeople = [];
    const seenIds = new Set();
    
    people.forEach(person => {
      if (!seenIds.has(person.id)) {
        seenIds.add(person.id);
        const personData = {
          ...person,
          fullName: getFullName(person),
          tutors: person.role === 'student' ? getTutorsForStudent(person.id) : [],
          parents: person.role === 'student' ? (getParentForStudent(person.id) ? [getParentForStudent(person.id)] : []) : [],
          students: person.role === 'tutor' ? getStudentsForTutor(person.id) : []
        };
        uniquePeople.push(personData);
      }
    });

    return uniquePeople;
  }, [selectedTab, selectedStudent, selectedTutor, searchQuery]);

  return (
    <div className="min-h-screen bg-white select-none">
      <div className="max-w-7xl mx-auto px-2 py-8">
        {/* Header Row */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#59528C]">
            PEOPLE
          </h1>
          
          <div className="flex items-center gap-6 select-none">
            {/* Tutors Online */}
            <div className="flex items-center gap-2">
              <span className="text-[#0D131C] font-medium">Tutors Online</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#322C5D] flex items-center justify-center">
                <span className="text-[#322C5D] text-sm font-semibold">{tutorsOnline}</span>
              </div>
            </div>
            
            {/* Currently in Session */}
            <div className="flex items-center gap-2">
              <span className="text-[#0D131C] font-medium">Currently in Session</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-[#322C5D] flex items-center justify-center">
                <span className="text-[#322C5D] text-sm font-semibold">{currentlyInSession}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Row */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {['STUDENTS', 'TUTORS', 'PARENTS', 'ALL'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`font-medium transition-colors ${
                  selectedTab === tab
                    ? 'text-[#59528C] underline decoration-2 underline-offset-2'
                    : 'text-[#9993C7]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Right section */}
          <div className="flex items-center gap-3">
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

            {/* By Student Dropdown */}
            <div className="relative student-dropdown-container">
              <button
                onClick={() => setIsStudentDropdownOpen(!isStudentDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
              >
                <span className="whitespace-nowrap">By student:</span>
                <span className="flex-1 text-left">{selectedStudent === 'all' ? 'All' : selectedStudent}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isStudentDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={() => {
                      setSelectedStudent('all');
                      setIsStudentDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg ${
                      selectedStudent === 'all' ? 'bg-gray-100 font-medium' : 'font-medium'
                    }`}
                  >
                    All
                  </button>
                  {uniqueStudents.map((student, index) => (
                    <button
                      key={student}
                      onClick={() => {
                        setSelectedStudent(student);
                        setIsStudentDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors ${
                        index === uniqueStudents.length - 1 ? 'rounded-b-lg' : ''
                      } ${
                        selectedStudent === student ? 'bg-gray-100 font-medium' : ''
                      }`}
                    >
                      {student}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* By Tutor Dropdown */}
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

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 pr-10 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white focus:outline-none focus:border-[#59528C] min-w-[200px]"
              />
              <svg
                className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#858789] pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Table Header */}
        <div className="mb-4 mt-12">
          <div className="grid gap-4" style={{ gridTemplateColumns: '60px 1fr 1fr 1fr 100px 120px' }}>
            <div className="text-left">
              <span className="font-bold text-black"></span>
            </div>
            <div className="text-left">
              <span className="font-bold text-black">Name</span>
            </div>
            <div className="text-left">
              <span className="font-bold text-black">Tutors</span>
            </div>
            <div className="text-left">
              <span className="font-bold text-black">Parents</span>
            </div>
            <div className="text-left">
              <span className="font-bold text-black">Role</span>
            </div>
            <div className="text-left">
              <span className="font-bold text-black">Message</span>
            </div>
          </div>
          {/* Horizontal separator line */}
          <div className="mt-4 border-t-2 border-[#C6C6C6]"></div>
        </div>

        {/* Table Rows */}
        <div className="space-y-4">
          {filteredPeople.map((person) => (
            <div
              key={person.id}
              className="grid gap-4 items-center"
              style={{ gridTemplateColumns: '60px 1fr 1fr 1fr 100px 120px' }}
            >
              {/* Profile Icon */}
              <div className="flex items-center justify-center">
                {getIconPath('Profile.svg') && (
                  <img
                    src={getIconPath('Profile.svg')}
                    alt="Profile"
                    className="w-10 h-10"
                  />
                )}
              </div>

              {/* Name */}
              <div className="text-left">
                <span className="text-[#0D131C]">{person.fullName}</span>
              </div>

              {/* Tutors */}
              <div className="text-left">
                <span className="text-[#0D131C]">
                  {person.role === 'student' ? (person.tutors.length > 0 ? person.tutors.join(', ') : '-') : '-'}
                </span>
              </div>

              {/* Parents */}
              <div className="text-left">
                <span className="text-[#0D131C]">
                  {person.role === 'student' ? (person.parents.length > 0 ? person.parents.join(', ') : '-') : '-'}
                </span>
              </div>

              {/* Role */}
              <div className="text-left">
                <span className="text-[#0D131C] capitalize">{person.role}</span>
              </div>

              {/* Message Button */}
              <div className="text-left">
                <button
                  onClick={() => {
                    // TODO: Implement message functionality
                    console.log('Message', person.id);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 bg-[#322C5D] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                >
                  {getIconPath('Communication.svg') && (
                    <img
                      src={getIconPath('Communication.svg')}
                      alt="Message"
                      className="w-4 h-4"
                      style={{ filter: 'brightness(0) invert(1)' }}
                    />
                  )}
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminPeople