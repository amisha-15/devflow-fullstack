import { useState, useEffect } from 'react'
import { getAllActivities } from '../services/activityService'
function RecentActivity() {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadActivities() {
      try {
       const data = await getAllActivities()
        setActivities(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadActivities()
  }, [])

  function getActivityIcon(action) {
    if (action === 'STATUS_CHANGED') return '◈'
    if (action === 'ASSIGNEE_CHANGED') return '↗'
    if (action === 'DUE_DATE_CHANGED') return '◷'
    if (action === 'TITLE_CHANGED') return '✎'
    return '•'
  }

  function getActivityType(action) {
    if (action === 'ASSIGNEE_CHANGED') return 'assignment'
    return 'issue'
  }

  return (
    <section className="recent-activity">

      <div className="section-header">
        <div>
          <h2>Recent Activity</h2>
          <p>Latest updates across all issues</p>
        </div>
      </div>

      <div className="activity-list">

        {loading && <p>Loading activities...</p>}

        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && activities.length === 0 && (
          <p>No activities found.</p>
        )}

        {!loading && !error && activities.map((activity) => (
          <div className="activity-item" key={activity.id}>

            <div className={`activity-icon ${getActivityType(activity.action)}`}>
              {getActivityIcon(activity.action)}
            </div>

            <div className="activity-content">
              <p>
                <strong>{activity.action.replaceAll('_', ' ')}</strong>
              </p>

              <p>{activity.details}</p>

              <span>
                {new Date(activity.createdAt).toLocaleString()}
              </span>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default RecentActivity
