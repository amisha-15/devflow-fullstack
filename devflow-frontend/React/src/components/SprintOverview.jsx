
import { useState, useEffect } from 'react'
import { getAllSprints } from '../services/sprintService'

function SprintOverview() {
  const [sprints, setSprints] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadSprints() {
      try {
        const data = await getAllSprints()
        setSprints(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadSprints()
  }, [])

  return (
    <section className="sprint-overview">

      <div className="section-header">
        <div>
          <h2>Sprint Overview</h2>
          <p>Track your team's sprint progress</p>
        </div>
      </div>

      <div className="sprint-list">

        {loading && <p>Loading sprints...</p>}

        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && sprints.length === 0 && (
          <p>No sprints found.</p>
        )}

        {!loading && !error && sprints.map((sprint) => (
          <div className="sprint-card" key={sprint.id}>

            <div className="sprint-top">
              <h3>{sprint.name}</h3>

              <span className={`sprint-status ${sprint.status.toLowerCase()}`}>
                {sprint.status}
              </span>
            </div>

            <p className="sprint-goal">{sprint.goal}</p>

            <p className="sprint-goal">
              Project: {sprint.project?.name || 'Not assigned'}
            </p>

            <div className="sprint-dates">
              <span>
                Start: {sprint.startDate}
              </span>

              <span>
                End: {sprint.endDate}
              </span>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default SprintOverview
