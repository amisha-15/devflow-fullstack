
const API_URL = 'http://localhost:8080/api/issues/dashboard'

export async function getDashboardOverview() {
  const token = localStorage.getItem('token')

  const response = await fetch(`${API_URL}/overview`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to load dashboard')
  }

  return data
}
