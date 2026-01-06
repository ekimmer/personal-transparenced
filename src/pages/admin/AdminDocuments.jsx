import React, { useState, useEffect, useMemo } from 'react';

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

// Fake document data
const fakeDocuments = [
  { id: 'doc-1', name: 'Algebra_Quiz_1.pdf', fileType: 'PDF', uploadedBy: 'John Martinez', uploadedByRole: 'Tutor', size: '2.4 MB', uploadedAt: '2025-08-12' },
  { id: 'doc-2', name: 'Grade_Report_Q3.jpg', fileType: 'Image', uploadedBy: 'Michael Chen', uploadedByRole: 'Parent', size: '1.8 MB', uploadedAt: '2025-08-12' },
  { id: 'doc-3', name: 'Fractions_Practice_Set.docx', fileType: 'DOCX', uploadedBy: 'Ethan Walker', uploadedByRole: 'Tutor', size: '456 KB', uploadedAt: '2025-08-20' },
  { id: 'doc-4', name: 'Student_Progress_Report.xlsx', fileType: 'XLSX', uploadedBy: 'Alice Nguyen', uploadedByRole: 'Admin', size: '3.2 MB', uploadedAt: '2025-08-15' },
  { id: 'doc-5', name: 'Physics_Notes.pdf', fileType: 'PDF', uploadedBy: 'Lena Park', uploadedByRole: 'Tutor', size: '5.1 MB', uploadedAt: '2025-08-18' },
  { id: 'doc-6', name: 'Essay_Template.docx', fileType: 'DOCX', uploadedBy: 'Omar Hassan', uploadedByRole: 'Tutor', size: '234 KB', uploadedAt: '2025-08-19' },
  { id: 'doc-7', name: 'Chemistry_Lab_Report.pdf', fileType: 'PDF', uploadedBy: 'Sophia Chen', uploadedByRole: 'Student', size: '1.2 MB', uploadedAt: '2025-08-21' },
  { id: 'doc-8', name: 'Presentation_Slides.pptx', fileType: 'PPTX', uploadedBy: 'Priya Raman', uploadedByRole: 'Tutor', size: '4.5 MB', uploadedAt: '2025-08-22' },
  { id: 'doc-9', name: 'Math_Worksheet.pdf', fileType: 'PDF', uploadedBy: 'Aisha Khan', uploadedByRole: 'Parent', size: '890 KB', uploadedAt: '2025-08-16' },
  { id: 'doc-10', name: 'Biology_Study_Guide.docx', fileType: 'DOCX', uploadedBy: 'Brian Patel', uploadedByRole: 'Admin', size: '2.7 MB', uploadedAt: '2025-08-17' },
  { id: 'doc-11', name: 'History_Timeline.jpg', fileType: 'Image', uploadedBy: 'Carlos Diaz', uploadedByRole: 'Parent', size: '1.5 MB', uploadedAt: '2025-08-14' },
  { id: 'doc-12', name: 'SAT_Practice_Test.pdf', fileType: 'PDF', uploadedBy: 'Ethan Walker', uploadedByRole: 'Tutor', size: '6.3 MB', uploadedAt: '2025-08-23' },
];

// Document Card Component
const DocumentCard = ({ document, onDownload, onDelete }) => {
  // Get badge background color based on file type
  const getBadgeBgColor = (fileType) => {
    switch (fileType) {
      case 'PDF':
        return 'bg-[#322C5D]'; // Dark purple
      case 'DOCX':
        return 'bg-[#916575]'; // Purple/brown
      case 'XLSX':
        return 'bg-[#7D8F4D]'; // Green
      case 'PPTX':
        return 'bg-[#927E63]'; // Brown/tan
      case 'Image':
        return 'bg-[#7C3232]'; // Dark red
      default:
        return 'bg-gray-600'; // Default dark gray
    }
  };

  return (
    <div className="bg-white border-2 border-[#C6C6C6] rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      {/* Upper half - Gray background (default until real samples) */}
      <div className="h-40 bg-gray-200 flex items-center justify-center relative">
        {/* File type badge */}
        <div className={`absolute top-2 right-2 px-3 py-1.5 ${getBadgeBgColor(document.fileType)} text-white text-sm font-medium rounded-2xl`}>
          {document.fileType}
        </div>
        <div className="text-gray-400 text-4xl font-bold">
          {document.fileType === 'PDF' && '📄'}
          {document.fileType === 'DOCX' && '📝'}
          {document.fileType === 'XLSX' && '📊'}
          {document.fileType === 'PPTX' && '📊'}
          {document.fileType === 'Image' && '🖼️'}
          {!['PDF', 'DOCX', 'XLSX', 'PPTX', 'Image'].includes(document.fileType) && '📎'}
        </div>
      </div>
      
      {/* Lower half - Document info */}
      <div className="p-4">
        {/* Document name */}
        <div className="mb-2">
          <p className="text-sm font-medium text-[#0D131C] truncate" title={document.name}>
            {document.name}
          </p>
        </div>
        
        {/* Uploaded by */}
        <div className="mb-2 flex items-center gap-1.5">
          <svg
            className="w-3 h-3 text-[#858789]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <p className="text-xs text-[#858789]">
            {document.uploadedBy}
          </p>
        </div>
        
        {/* Size */}
        <div className="mb-3">
          <p className="text-xs text-[#858789]">
            {document.size}
          </p>
        </div>
        
        {/* Divider line (not full width) */}
        <div className="mb-3 border-t border-[#C6C6C6] mx-2"></div>
        
        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onDownload(document.id)}
            className="flex-1 px-3 py-1.5 bg-[#304869] text-white text-xs font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Download
          </button>
          <button
            onClick={() => onDelete(document.id)}
            className="flex-1 px-3 py-1.5 border-2 border-[#916575] text-[#916575] bg-white text-xs font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminDocuments = () => {
  const [isFileTypeDropdownOpen, setIsFileTypeDropdownOpen] = useState(false);
  const [isUploadedByDropdownOpen, setIsUploadedByDropdownOpen] = useState(false);
  const [selectedFileType, setSelectedFileType] = useState('all');
  const [selectedUploadedBy, setSelectedUploadedBy] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isFileTypeDropdownOpen && !event.target.closest('.file-type-dropdown-container')) {
        setIsFileTypeDropdownOpen(false);
      }
      if (isUploadedByDropdownOpen && !event.target.closest('.uploaded-by-dropdown-container')) {
        setIsUploadedByDropdownOpen(false);
      }
    };

    if (isFileTypeDropdownOpen || isUploadedByDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isFileTypeDropdownOpen, isUploadedByDropdownOpen]);

  // Filter documents
  const filteredDocuments = useMemo(() => {
    let docs = [...fakeDocuments];

    // Filter by file type
    if (selectedFileType !== 'all') {
      docs = docs.filter(doc => doc.fileType === selectedFileType);
    }

    // Filter by uploaded by role
    if (selectedUploadedBy !== 'all') {
      docs = docs.filter(doc => doc.uploadedByRole === selectedUploadedBy);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      docs = docs.filter(doc => 
        doc.name.toLowerCase().includes(query) ||
        doc.uploadedBy.toLowerCase().includes(query)
      );
    }

    return docs;
  }, [selectedFileType, selectedUploadedBy, searchQuery]);

  // Handlers
  const handleDownload = (documentId) => {
    console.log('Download', documentId);
    // TODO: Implement download functionality
  };

  const handleDelete = (documentId) => {
    console.log('Delete', documentId);
    // TODO: Implement delete functionality
  };

  return (
    <div className="min-h-screen bg-white select-none">
      <div className="max-w-7xl mx-auto px-2 py-8">
        {/* Header Row */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#59528C]">
            DOCUMENTS
          </h1>
          
          <div className="flex items-center gap-3">
            {/* Upload Button */}
            <button className="flex items-center gap-2 px-4 py-2 bg-[#322C5D] text-white rounded-xl hover:opacity-90 transition-opacity">
              {getIconPath('Documents.svg') && (
                <img
                  src={getIconPath('Documents.svg')}
                  alt="Upload"
                  className="w-4 h-4"
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              )}
              <span className="text-sm font-medium">Upload</span>
            </button>

            {/* Sort by File Type Dropdown */}
            <div className="relative file-type-dropdown-container">
              <button
                onClick={() => setIsFileTypeDropdownOpen(!isFileTypeDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
              >
                <span className="whitespace-nowrap">Sort by File type:</span>
                <span className="flex-1 text-left">{selectedFileType === 'all' ? 'All' : selectedFileType}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isFileTypeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={() => {
                      setSelectedFileType('all');
                      setIsFileTypeDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg ${
                      selectedFileType === 'all' ? 'bg-gray-100 font-medium' : 'font-medium'
                    }`}
                  >
                    All
                  </button>
                  {['PDF', 'DOCX', 'XLSX', 'PPTX', 'Image'].map((type, index) => (
                    <button
                      key={type}
                      onClick={() => {
                        setSelectedFileType(type);
                        setIsFileTypeDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors ${
                        index === 4 ? 'rounded-b-lg' : ''
                      } ${
                        selectedFileType === type ? 'bg-gray-100 font-medium' : ''
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort by Uploaded By Dropdown */}
            <div className="relative uploaded-by-dropdown-container">
              <button
                onClick={() => setIsUploadedByDropdownOpen(!isUploadedByDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
              >
                <span className="whitespace-nowrap">Sort by Uploaded by:</span>
                <span className="flex-1 text-left">{selectedUploadedBy === 'all' ? 'All' : selectedUploadedBy}</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isUploadedByDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  <button
                    onClick={() => {
                      setSelectedUploadedBy('all');
                      setIsUploadedByDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors rounded-t-lg ${
                      selectedUploadedBy === 'all' ? 'bg-gray-100 font-medium' : 'font-medium'
                    }`}
                  >
                    All
                  </button>
                  {['Admin', 'Tutor', 'Parent', 'Student'].map((role, index) => (
                    <button
                      key={role}
                      onClick={() => {
                        setSelectedUploadedBy(role);
                        setIsUploadedByDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50 transition-colors ${
                        index === 3 ? 'rounded-b-lg' : ''
                      } ${
                        selectedUploadedBy === role ? 'bg-gray-100 font-medium' : ''
                      }`}
                    >
                      {role}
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

        {/* Documents Grid */}
        <div className="grid grid-cols-4 gap-6">
          {filteredDocuments.map((document) => (
            <DocumentCard
              key={document.id}
              document={document}
              onDownload={handleDownload}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDocuments