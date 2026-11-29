
const API_URL = 'http://localhost:8080/api/projects'

// Get JWT token
function getAuthHeaders() {
  const token = localStorage.getItem('token')

  return {
    Authorization: `Bearer ${token}`
  }
}

// 1. Get all files for a project
export async function getProjectFiles(projectId) {
  const response = await fetch(
    `${API_URL}/${projectId}/files`,
    {
      method: 'GET',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    throw new Error('Failed to load project files')
  }

  return await response.json()
}

// 2. Upload a project file
export async function uploadProjectFile(projectId, file) {
  const formData = new FormData()

  formData.append('file', file)

  const response = await fetch(
    `${API_URL}/${projectId}/files`,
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

// 3. Download a project file
export async function downloadProjectFile(projectId, fileId) {
  const response = await fetch(
    `${API_URL}/${projectId}/files/${fileId}/download`,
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

// 4. Delete a project file
export async function deleteProjectFile(projectId, fileId) {
  const response = await fetch(
    `${API_URL}/${projectId}/files/${fileId}`,
    {
      method: 'DELETE',
      headers: getAuthHeaders()
    }
  )

  if (!response.ok) {
    throw new Error('Failed to delete project file')
  }
}
