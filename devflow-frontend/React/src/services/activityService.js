const API_URL = 'http://localhost:8080/api/issues'

export async function getAllActivities() {
  const token = localStorage.getItem('token')

  const response = await fetch(
    `${API_URL}/activities?page=0&size=10`,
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
    throw new Error(data.error || 'Failed to load activities')
  }

  return data.content
}