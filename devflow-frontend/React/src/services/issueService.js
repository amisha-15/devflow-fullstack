
const API_URL = 'http://localhost:8080/api/issues'

export async function getAllIssues() {
  const token = localStorage.getItem('token')

  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to load issues')
  }

  return data
}


export async function createIssue(issueData) {
  const token = localStorage.getItem('token')

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(issueData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to create issue')
  }

  return data
}


export async function updateIssue(id, issueData) {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(issueData)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to update issue')
  }

  return data
}

export async function deleteIssue(id) {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.error || 'Failed to delete issue')
  }
}

export async function unassignIssue(issueId) {
  const token = localStorage.getItem('token')

  const response = await fetch(
    `${API_URL}/${issueId}/assignee`,
    {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to unassign issue')
  }

  return data
}


