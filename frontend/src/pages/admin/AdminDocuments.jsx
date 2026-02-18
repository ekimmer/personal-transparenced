import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { adminStyles, getIconPath } from '../../styles/adminStyles'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import {
  listOrgDocuments,
  createDocumentUpload,
  uploadFileToSignedUrl,
  completeDocumentUpload,
  getDocumentDownloadUrl,
  deleteDocument,
} from '../../services/documentService'

const FILE_TYPES = ['PDF', 'DOCX', 'XLSX', 'PPTX', 'Image', 'Other']
const ROLES = ['Admin', 'Tutor', 'Parent', 'Student', 'Owner', 'Devops', 'Unknown']

function normalizeFileType(doc) {
  const contentType = String(doc.content_type || '').toLowerCase()
  const fileName = String(doc.file_name || '').toLowerCase()
  if (contentType.includes('pdf') || fileName.endsWith('.pdf')) return 'PDF'
  if (contentType.includes('word') || fileName.endsWith('.docx') || fileName.endsWith('.doc')) return 'DOCX'
  if (contentType.includes('sheet') || fileName.endsWith('.xlsx') || fileName.endsWith('.csv')) return 'XLSX'
  if (contentType.includes('presentation') || fileName.endsWith('.pptx')) return 'PPTX'
  if (contentType.startsWith('image/')) return 'Image'
  return 'Other'
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  const value = bytes / (1024 ** idx)
  return `${value.toFixed(value >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`
}

const DocumentCard = ({ document, onDownload, onDelete }) => {
  const getBadgeBgColor = (fileType) => {
    switch (fileType) {
      case 'PDF':
        return 'bg-[#322C5D]'
      case 'DOCX':
        return 'bg-[#916575]'
      case 'XLSX':
        return 'bg-[#7D8F4D]'
      case 'PPTX':
        return 'bg-[#927E63]'
      case 'Image':
        return 'bg-[#7C3232]'
      default:
        return 'bg-gray-600'
    }
  }

  return (
    <div className="bg-white border-2 border-[#C6C6C6] rounded-lg overflow-hidden hover:shadow-md transition-shadow">
      <div className="h-40 bg-gray-200 flex items-center justify-center relative">
        <div className={`absolute top-2 right-2 px-3 py-1.5 ${getBadgeBgColor(document.fileType)} text-white text-sm font-medium rounded-2xl`}>
          {document.fileType}
        </div>
        <div className="text-gray-400 text-4xl font-bold">{document.fileType}</div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <p className="text-sm font-medium text-[#0D131C] truncate" title={document.name}>
            {document.name}
          </p>
        </div>

        <div className="mb-2 flex items-center gap-1.5">
          <svg className="w-3 h-3 text-[#858789]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <p className="text-xs text-[#858789]">{document.uploadedBy} ({document.uploadedByRole})</p>
        </div>

        <div className="mb-3">
          <p className="text-xs text-[#858789]">{document.size}</p>
        </div>

        <div className="mb-3 border-t border-[#C6C6C6] mx-2" />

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
  )
}

const AdminDocuments = () => {
  const [isFileTypeDropdownOpen, setIsFileTypeDropdownOpen] = useState(false)
  const [isUploadedByDropdownOpen, setIsUploadedByDropdownOpen] = useState(false)
  const [selectedFileType, setSelectedFileType] = useState('all')
  const [selectedUploadedBy, setSelectedUploadedBy] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dashboard, setDashboard] = useState(null)
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionBusy, setActionBusy] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isFileTypeDropdownOpen && !event.target.closest('.file-type-dropdown-container')) setIsFileTypeDropdownOpen(false)
      if (isUploadedByDropdownOpen && !event.target.closest('.uploaded-by-dropdown-container')) setIsUploadedByDropdownOpen(false)
    }
    if (isFileTypeDropdownOpen || isUploadedByDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isFileTypeDropdownOpen, isUploadedByDropdownOpen])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        const data = await loadRoleDashboardData()
        if (cancelled) return
        setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load org context')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const refreshDocuments = useCallback(async (query = '') => {
    if (!dashboard?.orgId) return
    const docs = await listOrgDocuments(dashboard.orgId, query)
    setDocuments(docs)
  }, [dashboard?.orgId])

  useEffect(() => {
    let cancelled = false
    const loadDocs = async () => {
      if (!dashboard?.orgId) return
      try {
        setLoading(true)
        await refreshDocuments(searchQuery.trim())
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load documents')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadDocs()
    return () => { cancelled = true }
  }, [dashboard?.orgId, refreshDocuments, searchQuery])

  const mappedDocuments = useMemo(() => {
    const roleMap = dashboard?.membersByUserId || {}
    return documents.map((doc) => {
      const member = roleMap[doc.uploaded_by] || {}
      const uploadedBy = member.display_name || doc.uploaded_by_name || member.email || 'Unknown'
      const role = String(member.role || 'Unknown')
      return {
        id: doc.document_id,
        name: doc.file_name,
        fileType: normalizeFileType(doc),
        uploadedBy,
        uploadedByRole: role.charAt(0).toUpperCase() + role.slice(1).toLowerCase(),
        size: formatBytes(Number(doc.size_bytes || 0)),
      }
    })
  }, [documents, dashboard?.membersByUserId])

  const filteredDocuments = useMemo(() => {
    let docs = [...mappedDocuments]
    if (selectedFileType !== 'all') docs = docs.filter((doc) => doc.fileType === selectedFileType)
    if (selectedUploadedBy !== 'all') docs = docs.filter((doc) => doc.uploadedByRole === selectedUploadedBy)
    return docs
  }, [mappedDocuments, selectedFileType, selectedUploadedBy])

  const handleUploadClick = () => fileInputRef.current?.click()

  const handleFileSelected = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || !dashboard?.orgId) return
    try {
      setActionBusy(true)
      setError('')
      const start = await createDocumentUpload(dashboard.orgId, file)
      await uploadFileToSignedUrl(start.uploadUrl, file)
      await completeDocumentUpload(dashboard.orgId, start.document.document_id)
      await refreshDocuments(searchQuery.trim())
    } catch (e) {
      setError(e?.message || 'Upload failed')
    } finally {
      setActionBusy(false)
    }
  }

  const handleDownload = async (documentId) => {
    if (!dashboard?.orgId) return
    try {
      setActionBusy(true)
      const url = await getDocumentDownloadUrl(dashboard.orgId, documentId)
      if (url) window.open(url, '_blank', 'noopener,noreferrer')
    } catch (e) {
      setError(e?.message || 'Download failed')
    } finally {
      setActionBusy(false)
    }
  }

  const handleDelete = async (documentId) => {
    if (!dashboard?.orgId) return
    const ok = window.confirm('Delete this document?')
    if (!ok) return
    try {
      setActionBusy(true)
      await deleteDocument(dashboard.orgId, documentId)
      await refreshDocuments(searchQuery.trim())
    } catch (e) {
      setError(e?.message || 'Delete failed')
    } finally {
      setActionBusy(false)
    }
  }

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#59528C]">DOCUMENTS</h1>

          <div className="flex items-center gap-3">
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileSelected} />
            <button
              onClick={handleUploadClick}
              disabled={actionBusy || !dashboard?.orgId}
              className="flex items-center gap-2 px-4 py-2 bg-[#322C5D] text-white rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
            >
              {getIconPath('Documents.svg') && (
                <img src={getIconPath('Documents.svg')} alt="Upload" className="w-4 h-4" style={{ filter: 'brightness(0) invert(1)' }} />
              )}
              <span className="text-sm font-medium">{actionBusy ? 'Working...' : 'Upload'}</span>
            </button>

            <div className="relative file-type-dropdown-container">
              <button
                onClick={() => setIsFileTypeDropdownOpen(!isFileTypeDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
              >
                <span className="whitespace-nowrap">Sort by File type:</span>
                <span className="flex-1 text-left">{selectedFileType === 'all' ? 'All' : selectedFileType}</span>
              </button>
              {isFileTypeDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  <button onClick={() => { setSelectedFileType('all'); setIsFileTypeDropdownOpen(false) }} className="w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50">All</button>
                  {FILE_TYPES.map((type) => (
                    <button key={type} onClick={() => { setSelectedFileType(type); setIsFileTypeDropdownOpen(false) }} className="w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50">
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative uploaded-by-dropdown-container">
              <button
                onClick={() => setIsUploadedByDropdownOpen(!isUploadedByDropdownOpen)}
                className="px-4 py-2 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2 min-w-[200px] max-w-[300px]"
              >
                <span className="whitespace-nowrap">Sort by Uploaded by:</span>
                <span className="flex-1 text-left">{selectedUploadedBy === 'all' ? 'All' : selectedUploadedBy}</span>
              </button>
              {isUploadedByDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border-2 border-[#C6C6C6] rounded-lg shadow-lg z-10 overflow-hidden">
                  <button onClick={() => { setSelectedUploadedBy('all'); setIsUploadedByDropdownOpen(false) }} className="w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50">All</button>
                  {ROLES.map((role) => (
                    <button key={role} onClick={() => { setSelectedUploadedBy(role); setIsUploadedByDropdownOpen(false) }} className="w-full text-left px-4 py-2 text-sm text-[#858789] hover:bg-gray-50">
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-4 py-2 pr-10 border-2 border-[#C6C6C6] rounded-lg text-sm text-[#858789] font-medium bg-white focus:outline-none focus:border-[#59528C] min-w-[200px]"
              />
            </div>
          </div>
        </div>

        {error ? <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}
        {loading ? <div className="text-sm text-[#858789]">Loading documents...</div> : null}

        {!loading && (
          <div className="grid grid-cols-4 gap-6">
            {filteredDocuments.map((document) => (
              <DocumentCard key={document.id} document={document} onDownload={handleDownload} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDocuments