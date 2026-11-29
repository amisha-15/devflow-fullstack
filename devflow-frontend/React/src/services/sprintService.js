
const API_URL = 'http://localhost:8080/api/sprints'

export async function getAllSprints() {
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
    throw new Error(data.error || 'Failed to load sprints')
  }

  return data
}
