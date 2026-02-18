import apiClient from './apiClient'

export async function listOrgDocuments(orgId, query = '') {
  const qs = query ? `?q=${encodeURIComponent(query)}` : ''
  const { data, error } = await apiClient.request(`/api/orgs/${encodeURIComponent(orgId)}/documents${qs}`)
  if (error) throw new Error(error.message || 'Failed to load documents')
  return Array.isArray(data?.documents) ? data.documents : []
}

export async function createDocumentUpload(orgId, file) {
  const { data, error } = await apiClient.request(`/api/orgs/${encodeURIComponent(orgId)}/documents/upload-url`, {
    method: 'POST',
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || 'application/octet-stream',
      sizeBytes: file.size,
    }),
  })
  if (error) throw new Error(error.message || 'Failed to start upload')
  return data
}

export async function uploadFileToSignedUrl(uploadUrl, file) {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': file.type || 'application/octet-stream',
    },
    body: file,
  })
  if (!response.ok) {
    throw new Error(`Upload failed (${response.status})`)
  }
}

export async function completeDocumentUpload(orgId, documentId) {
  const { data, error } = await apiClient.request(`/api/orgs/${encodeURIComponent(orgId)}/documents/${encodeURIComponent(documentId)}/complete`, {
    method: 'POST',
  })
  if (error) throw new Error(error.message || 'Failed to complete upload')
  return data
}

export async function getDocumentDownloadUrl(orgId, documentId) {
  const { data, error } = await apiClient.request(`/api/orgs/${encodeURIComponent(orgId)}/documents/${encodeURIComponent(documentId)}/download-url`)
  if (error) throw new Error(error.message || 'Failed to create download link')
  return data?.downloadUrl || ''
}

export async function deleteDocument(orgId, documentId) {
  const { data, error } = await apiClient.request(`/api/orgs/${encodeURIComponent(orgId)}/documents/${encodeURIComponent(documentId)}`, {
    method: 'DELETE',
  })
  if (error) throw new Error(error.message || 'Failed to delete document')
  return data
}
