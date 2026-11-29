
const API_URL = 'http://localhost:8080/api/issues'

// Get comments for a particular issue
export async function getIssueComments(issueId, page = 0, size = 10) {
  const token = localStorage.getItem('token')

  const response = await fetch(
    `${API_URL}/${issueId}/comments?page=${page}&size=${size}`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to load comments')
  }

  return data
}

// Add a comment to a particular issue
export async function addIssueComment(issueId, content) {
  const token = localStorage.getItem('token')

  const response = await fetch(
    `${API_URL}/${issueId}/comments`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content })
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to add comment')
  }

  return data
}
