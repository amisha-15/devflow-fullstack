
import { useState, useEffect } from 'react'
import { getAllIssues } from '../services/issueService'

function Kanban() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadIssues() {
      try {
        const data = await getAllIssues()
        setIssues(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadIssues()
  }, [])

  const columns = [
    {
      title: 'Open',
      status: 'OPEN'
    },
    {
      title: 'In Progress',
      status: 'IN_PROGRESS'
    },
    {
      title: 'Resolved',
      status: 'RESOLVED'
    },
    {
      title: 'Closed',
      status: 'CLOSED'
    }
  ]

  return (
    <section className="kanban-page">

      <div className="kanban-header">
        <div>
          <h1>Kanban Board</h1>
          <p>Visualize and manage your team's workflow.</p>
        </div>
      </div>

      {loading && <p>Loading issues...</p>}

      {error && <p className="auth-error">{error}</p>}

      {!loading && !error && (
        <div className="kanban-board">

          {columns.map((column) => {
            const columnIssues = issues.filter(
              (issue) => issue.status === column.status
            )

            return (
              <div className="kanban-column" key={column.status}>

                <div className="kanban-column-header">
                  <h3>{column.title}</h3>
                  <span>{columnIssues.length}</span>
                </div>

                <div className="kanban-cards">

                  {columnIssues.map((issue) => (
                    <div className="kanban-card" key={issue.id}>

                      <span className="kanban-issue-id">
                        DEV-{issue.id}
                      </span>

                      <h4>{issue.title}</h4>

                      <div className="kanban-card-bottom">

                        <span className={`priority ${(issue.priority || 'LOW').toLowerCase()}`}>
                          {issue.priority || 'Not set'}
                        </span>

                        <span className="kanban-assignee">
                          {issue.assignee?.name || 'Unassigned'}
                        </span>

                      </div>

                    </div>
                  ))}

                  {columnIssues.length === 0 && (
                    <p className="empty-column">No issues yet</p>
                  )}

                </div>

              </div>
            )
          })}

        </div>
      )}

    </section>
  )
}

export default Kanban
