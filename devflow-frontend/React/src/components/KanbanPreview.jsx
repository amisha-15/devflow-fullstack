
import { useState, useEffect } from 'react'
import { getAllIssues } from '../services/issueService'

function KanbanPreview() {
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
    <section className="kanban-preview">

      <div className="section-header">
        <div>
          <h2>Kanban Board</h2>
          <p>Overview of your issue workflow</p>
        </div>
      </div>

      {loading && <p>Loading issues...</p>}

      {error && <p className="auth-error">{error}</p>}

      {!loading && !error && (
        <div className="kanban-columns">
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

                {columnIssues.map((issue) => (
                  <div className="kanban-issue" key={issue.id}>
                    <h4>{issue.title}</h4>

                    <span className={`priority ${issue.priority.toLowerCase()}`}>
                      {issue.priority}
                    </span>
                  </div>
                ))}

                {columnIssues.length === 0 && (
                  <p className="empty-column">No issues yet</p>
                )}

              </div>
            )
          })}
        </div>
      )}

    </section>
  )
}

export default KanbanPreview
