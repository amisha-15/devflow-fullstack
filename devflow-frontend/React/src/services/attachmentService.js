
const API_URL = 'http://localhost:8080/api/issues'

// Get JWT token
function getAuthHeaders() {
  const token = localStorage.getItem('token')

  return {
    Authorization: `Bearer ${token}`
  }
}

// 1. Get all attachments for an issue

export async function getAttachments(issueId) {
  const response = await fetch(
    `${API_URL}/${issueId}/attachments`,
    {
      method: 'GET',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    throw new Error('Failed to load attachments')
  }

  return await response.json()
}


// 2. Upload an attachment
export async function uploadAttachment(issueId, file) {
  const formData = new FormData()

  formData.append('file', file)

  const response = await fetch(
    `${API_URL}/${issueId}/attachments`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: formData
    }
  )

  if (!response.ok) {
    throw new Error('File upload failed')
  }

  return await response.json()
}

// 3. Download an attachment
export async function downloadAttachment(issueId, attachmentId) {
  const response = await fetch(
    `${API_URL}/${issueId}/attachments/${attachmentId}/download`,
    {
      method: 'GET',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    throw new Error('File download failed')
  }

  return await response.blob()
}

// 4. Delete an attachment
export async function deleteAttachment(issueId, attachmentId) {
  const response = await fetch(
    `${API_URL}/${issueId}/attachments/${attachmentId}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    throw new Error('Failed to delete attachment')
  }
}

