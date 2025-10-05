import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Calendar,
  User,
  Tag,
  SortAsc,
  SortDesc,
  FileDown,
  Share2
} from 'lucide-react';

const NotesSystem = () => {
  const { role, user } = useUser();
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAuthor, setFilterAuthor] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [filterTags, setFilterTags] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedNote, setSelectedNote] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Mock data - TODO: Replace with Supabase queries
  useEffect(() => {
    const mockNotes = [
      {
        id: 1,
        title: "Student Progress - Sophia Chen",
        content: "Sophia has shown significant improvement in algebra. She's now comfortable with quadratic equations and is ready to move on to more advanced topics. Parent is very pleased with progress.",
        author: "John Martinez",
        authorId: "u-tutor-1",
        studentId: "u-student-1",
        studentName: "Sophia Chen",
        tags: ["progress", "math", "positive"],
        createdAt: "2025-01-20T10:30:00Z",
        updatedAt: "2025-01-20T10:30:00Z",
        type: "session_notes"
      },
      {
        id: 2,
        title: "Parent Concern - Noah Khan",
        content: "Parent called expressing concern about Noah's physics grade. He's struggling with kinematics concepts. Need to adjust teaching approach and provide additional practice materials.",
        author: "John Martinez",
        authorId: "u-tutor-1",
        studentId: "u-student-2",
        studentName: "Noah Khan",
        tags: ["concern", "physics", "parent_communication"],
        createdAt: "2025-01-19T14:15:00Z",
        updatedAt: "2025-01-19T14:15:00Z",
        type: "parent_communication"
      },
      {
        id: 3,
        title: "Session Planning - Liam Diaz",
        content: "Next session should focus on essay structure and thesis development. Student needs help with organizing ideas and creating strong topic sentences.",
        author: "Lena Park",
        authorId: "u-tutor-2",
        studentId: "u-student-3",
        studentName: "Liam Diaz",
        tags: ["planning", "english", "essay"],
        createdAt: "2025-01-18T16:45:00Z",
        updatedAt: "2025-01-18T16:45:00Z",
        type: "session_planning"
      },
      {
        id: 4,
        title: "Resource Recommendation - Emma Miller",
        content: "Student would benefit from additional biology resources. Recommend Khan Academy videos on cell biology and practice worksheets on photosynthesis.",
        author: "Omar Hassan",
        authorId: "u-tutor-3",
        studentId: "u-student-4",
        studentName: "Emma Miller",
        tags: ["resources", "biology", "recommendation"],
        createdAt: "2025-01-17T11:20:00Z",
        updatedAt: "2025-01-17T11:20:00Z",
        type: "resource_recommendation"
      },
      {
        id: 5,
        title: "Behavioral Note - Mason Rodgers",
        content: "Student was distracted during session. Need to discuss with parent about creating a better study environment. Student responds well to interactive activities.",
        author: "Ethan Walker",
        authorId: "u-tutor-5",
        studentId: "u-student-6",
        studentName: "Mason Rodgers",
        tags: ["behavior", "distraction", "environment"],
        createdAt: "2025-01-16T13:30:00Z",
        updatedAt: "2025-01-16T13:30:00Z",
        type: "behavioral_notes"
      }
    ];

    setNotes(mockNotes);
  }, []);

  const isAdmin = role === 'admin';
  const isTutor = role === 'tutor';

  // Get unique authors, tags, and date ranges for filters
  const authors = [...new Set(notes.map(note => note.author))];
  const allTags = [...new Set(notes.flatMap(note => note.tags))];
  const dateRanges = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ];

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesAuthor = filterAuthor === 'all' || note.author === filterAuthor;
    
    const matchesTags = filterTags === 'all' || note.tags.includes(filterTags);
    
    const matchesDate = filterDate === 'all' || (() => {
      const noteDate = new Date(note.createdAt);
      const now = new Date();
      switch (filterDate) {
        case 'today':
          return noteDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return noteDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return noteDate >= monthAgo;
        case 'quarter':
          const quarterAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          return noteDate >= quarterAgo;
        default:
          return true;
      }
    })();

    // Role-based filtering
    const matchesRole = isAdmin || (isTutor && note.authorId === user?.id);

    return matchesSearch && matchesAuthor && matchesTags && matchesDate && matchesRole;
  }).sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case 'date':
        comparison = new Date(a.createdAt) - new Date(b.createdAt);
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'author':
        comparison = a.author.localeCompare(b.author);
        break;
      case 'student':
        comparison = a.studentName.localeCompare(b.studentName);
        break;
      default:
        comparison = 0;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleExport = (format) => {
    // TODO: Implement export functionality
    console.log(`Exporting notes in ${format} format`);
    
    if (format === 'csv') {
      const csvContent = [
        ['Title', 'Content', 'Author', 'Student', 'Tags', 'Created At', 'Type'],
        ...filteredNotes.map(note => [
          note.title,
          note.content.replace(/\n/g, ' '),
          note.author,
          note.studentName,
          note.tags.join('; '),
          new Date(note.createdAt).toLocaleDateString(),
          note.type
        ])
      ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `notes_export_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeColor = (type) => {
    const colors = {
      session_notes: 'bg-blue-100 text-blue-800',
      parent_communication: 'bg-green-100 text-green-800',
      session_planning: 'bg-purple-100 text-purple-800',
      resource_recommendation: 'bg-yellow-100 text-yellow-800',
      behavioral_notes: 'bg-red-100 text-red-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const NoteCard = ({ note }) => {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
           onClick={() => {
             setSelectedNote(note);
             setShowModal(true);
             setIsEditing(false);
           }}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{note.title}</h3>
            <p className="text-gray-600 text-sm line-clamp-3">{note.content}</p>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(note.type)}`}>
            {note.type.replace('_', ' ')}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {note.author}
            </span>
            <span className="flex items-center">
              <User className="h-4 w-4 mr-1" />
              {note.studentName}
            </span>
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {formatDate(note.createdAt)}
            </span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {note.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
              {tag}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const NoteModal = ({ note, onClose }) => {
    const [editData, setEditData] = useState({
      title: note?.title || '',
      content: note?.content || '',
      tags: note?.tags || [],
      type: note?.type || 'session_notes'
    });

    const handleSave = () => {
      // TODO: Implement save functionality with Supabase
      if (isEditing) {
        setNotes(notes.map(n => 
          n.id === note.id 
            ? { ...n, ...editData, updatedAt: new Date().toISOString() }
            : n
        ));
      } else {
        const newNote = {
          id: Date.now(),
          ...editData,
          author: user?.user_metadata?.display_name || 'Current User',
          authorId: user?.id,
          studentId: note?.studentId || '',
          studentName: note?.studentName || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        setNotes([newNote, ...notes]);
      }
      onClose();
    };

    const handleTagAdd = (tag) => {
      if (tag && !editData.tags.includes(tag)) {
        setEditData({ ...editData, tags: [...editData.tags, tag] });
      }
    };

    const handleTagRemove = (tagToRemove) => {
      setEditData({ ...editData, tags: editData.tags.filter(tag => tag !== tagToRemove) });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {isEditing ? 'Edit Note' : 'View Note'}
              </h2>
              <div className="flex space-x-2">
                {!isEditing && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm flex items-center"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </button>
                )}
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{note.title}</p>
                )}
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                {isEditing ? (
                  <textarea
                    value={editData.content}
                    onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  />
                ) : (
                  <div className="text-gray-900 whitespace-pre-wrap">{note.content}</div>
                )}
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                {isEditing ? (
                  <select
                    value={editData.type}
                    onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="session_notes">Session Notes</option>
                    <option value="parent_communication">Parent Communication</option>
                    <option value="session_planning">Session Planning</option>
                    <option value="resource_recommendation">Resource Recommendation</option>
                    <option value="behavioral_notes">Behavioral Notes</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(note.type)}`}>
                    {note.type.replace('_', ' ')}
                  </span>
                )}
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                {isEditing ? (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {editData.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center">
                          {tag}
                          <button 
                            onClick={() => handleTagRemove(tag)}
                            className="ml-1 text-blue-600 hover:text-blue-800"
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Add a tag..."
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleTagAdd(e.target.value.trim());
                          e.target.value = '';
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {note.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Metadata */}
              {!isEditing && (
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>Author:</strong> {note.author}
                  </div>
                  <div>
                    <strong>Student:</strong> {note.studentName}
                  </div>
                  <div>
                    <strong>Created:</strong> {formatDate(note.createdAt)}
                  </div>
                  <div>
                    <strong>Updated:</strong> {formatDate(note.updatedAt)}
                  </div>
                </div>
              )}

              {/* Actions */}
              {isEditing && (
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Save Note
                  </button>
                </div>
              )}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Notes & Documentation</h1>
          <p className="text-gray-600">
            Manage student notes, session documentation, and communication records
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Notes</p>
                <p className="text-2xl font-semibold text-gray-900">{notes.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Students</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {new Set(notes.map(note => note.studentId)).size}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Tag className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Unique Tags</p>
                <p className="text-2xl font-semibold text-gray-900">{allTags.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {notes.filter(note => {
                    const noteDate = new Date(note.createdAt);
                    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                    return noteDate >= weekAgo;
                  }).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <select
                value={filterAuthor}
                onChange={(e) => setFilterAuthor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Authors</option>
                {authors.map(author => (
                  <option key={author} value={author}>{author}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Dates</option>
                {dateRanges.map(range => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={filterTags}
                onChange={(e) => setFilterTags(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Tags</option>
                {allTags.map(tag => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-4 flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
                <option value="author">Sort by Author</option>
                <option value="student">Sort by Student</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50 flex items-center"
              >
                {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
              </button>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => handleExport('csv')}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Add Note
              </button>
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map(note => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>

        {/* Empty State */}
        {filteredNotes.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notes found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Note Modal */}
        {showModal && selectedNote && (
          <NoteModal 
            note={selectedNote} 
            onClose={() => {
              setShowModal(false);
              setSelectedNote(null);
              setIsEditing(false);
            }} 
          />
        )}
      </div>
    </div>
  );
};

export default NotesSystem;



