
import { useState, useEffect } from 'react'
import { getAllSprints } from '../services/sprintService'

function Sprints() {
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
    <section className="sprints-page">

      <div className="sprints-header">
        <div>
          <h1>Sprints</h1>
          <p>Plan and track your team's sprint progress.</p>
        </div>

        <button className="create-sprint-btn">
          + Create Sprint
        </button>
      </div>

      {loading && <p>Loading sprints...</p>}

      {error && <p className="auth-error">{error}</p>}

      {!loading && !error && (
        <div className="sprints-grid">

          {sprints.map((sprint) => (
            <div className="sprint-page-card" key={sprint.id}>

              <div className="sprint-page-top">
                <h3>{sprint.name}</h3>

                <span className={`sprint-page-status ${sprint.status.toLowerCase()}`}>
                  {sprint.status}
                </span>
              </div>

              <p className="sprint-page-goal">
                {sprint.goal}
              </p>

              <div className="sprint-page-dates">
                <div>
                  <span>Start Date</span>
                  <strong>{sprint.startDate}</strong>
                </div>

                <div>
                  <span>End Date</span>
                  <strong>{sprint.endDate}</strong>
                </div>
              </div>

              <div className="sprint-page-issues">
                <span>Project</span>
                <strong>{sprint.project?.name || 'Not assigned'}</strong>
              </div>

            </div>
          ))}

        </div>
      )}

      {!loading && !error && sprints.length === 0 && (
        <p>No sprints found.</p>
      )}

    </section>
  )
}

export default Sprints
