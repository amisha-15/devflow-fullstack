
function IssueOverview({ overview }) {
  const status = overview?.statusSummary || {}

  const issues = [
    {
      status: 'Open',
      count: status.openIssues ?? 0,
      color: 'open'
    },
    {
      status: 'In Progress',
      count: status.inProgressIssues ?? 0,
      color: 'progress'
    },
    {
      status: 'Completed',
      count: (status.resolvedIssues ?? 0) + (status.closedIssues ?? 0),
      color: 'completed'
    }
  ]

  return (
    <section className="issue-overview">

      <div className="section-header">
        <div>
          <h2>Issue Overview</h2>
          <p>Current status of all issues</p>
        </div>
      </div>

      <div className="issue-list">
        {issues.map((issue) => (
          <div className="issue-item" key={issue.status}>

            <div className="issue-details">
              <span className={`issue-dot ${issue.color}`}></span>
              <span>{issue.status}</span>
            </div>

            <strong>{issue.count}</strong>

          </div>
        ))}
      </div>

    </section>
  )
}

export default IssueOverview
